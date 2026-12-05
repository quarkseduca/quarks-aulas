# Estudo · Edital × AE × apostila × slides · Química PISM I

Feito em 05/12/2026, só leitura (nada criado nem gravado nos repositórios, fora este relatório). Molde: `../estudo-pism1-matematica/estudo-edital.md`.

**Decisões do dono já tomadas (05/12/2026), aplicadas aqui:**
- As questões dos slides **não precisam estar na apostila** (Modelo do banco ou oficiais); **gêmeas nunca** entram nos slides. A teoria e os exemplos continuam saindo da apostila do curso.
- Subcapítulo com poucas Modelo PISM I pode completar com outros modelos (Modelo IF, exercícios em sala, lotes AE), anotado nas notas. Sem repetir questão entre partes e blocos; as questões dos blocos "Questões do PISM" ficam reservadas.
- Na Matemática, o dono tirou dos slides do PISM I o que o edital de hoje põe em outro módulo (logaritmos: "são assuntos do PISM III atualmente"). O mesmo critério é a base da recomendação sobre Bohr, eletronegatividade e Nox (item 2.6), mas a decisão é do dono.

Fontes lidas:
- Programa: `quarks-cerebro/apostilas/programas/quimica-pism.txt`, págs. 63 a 65 (Módulo I): 3 tópicos estruturantes, 12 objetos do conhecimento e 16 descritores. Os códigos `PISM1-Q.01` a `.16` do banco (usados em `raio-x-provas.md`) são esses 16 descritores, na ordem do PDF. Módulo II (pág. 66) conferido para Lewis, eletronegatividade, Nox e forças intermoleculares.
- Trilha no sistema: `quarks-gestao/editais.json` (`pism1` › `Química`, 19 itens, `pism1-qui-01` a `-19`).
- AE: `apostilas/ae/pism1/quimica/ordem.md` (26/10/2026) e as 22 unidades (linha `Teoria:` de cada uma).
- Apostila do curso: `apostilas/pism1/quimica/cap01` a `cap05` e `cap13-quimica-ambiental.md` (teoria refeita em 09/11/2026, 80 blocos), `plano.md` e `correcoes-2026-11-12.md`. **Os `.md` dos capítulos são a verdade:** a tabela "Capítulos e subcapítulos" e a "Conferência" do `plano.md` descrevem a versão de 12/10/2026 (o próprio plano avisa).
- Teorias que o AE usa fora do PISM I: `pism3/quimica/cap02` (2.1, Bohr) e `pism2/quimica/cap02` (2.5) e `cap03` (3.7).
- Slides: `quarks-aulas/planejamento/cronograma.json` (`pism1/quimica`, **26 partes**, só `modelos-atomicos` pronta), `aulas/quimica/pism1/modelos-atomicos.html`, `build.py` (`lugar_no_plano`), `CLAUDE.md` do `quarks-aulas`.
- Provas: `apostilas/raio-x-provas.md`, seção "PISM I · Química" (77 oficiais, 2016 a 2026) e os 11 arquivos `questoes/oficiais/pism1/<ano>/dia1-quimica.md`.
- Calibração: Química do IF pronta (`aulas/quimica/if/`: **25 partes** e 5 blocos, não 31; 12 a 16 telas por parte) e Física do PISM I pronta (60 partes e 11 blocos; 12 a 20 telas por parte).

---

## 1. Programa do Módulo I, item por item

Tópicos estruturantes (literal): *Constituição e Propriedades da Matéria* (9 objetos), *Transformações da Matéria* (2 objetos) e *Química: Ambiente, Saúde e Vida* (3 objetos).

### 1.1 Descritores × trilha × AE × apostila × cronograma

"Caiu" = vezes que o descritor é citado nas 77 oficiais (uma questão pode citar mais de um). Apostila: subcapítulo › bloco `Teoria:`.

| Descritor | Objeto e texto do programa (resumo) | Caiu | Trilha | AE | Apostila | cronograma.json | Situação |
|---|---|--:|---|---|---|---|---|
| Q.01 | História e Filosofia da Ciência: história dos modelos, descoberta do elétron e do núcleo | 4 | qui-04 | modelos-atomicos | 2.1 (Dalton, Thomson, Rutherford) | modelos (pronta) | ok |
| Q.02 | Simbologia e estrutura do átomo: representar os modelos de Dalton, Thomson e Rutherford | 10 | qui-04 | modelos-atomicos | 2.1; 2.2 › Partículas subatômicas | modelos (pronta) | ok; a parte pronta tem 1 833 palavras e 24 telas (acima da régua) |
| Q.03 | Tabela periódica: correlacionar números atômicos e massas atômicas aos elementos, pelos **nomes e símbolos** | 18 | qui-05 (+ qui-16) | numero-atomico, distribuicao, tabela | 2.2 › Massa atômica; 2.3; 2.4 (5 blocos) | tabela 1 parte; número atômico 2; distribuição 2 | **lacunas:** "Nomes e símbolos dos elementos" (o próprio descritor) e "Histórico da tabela periódica"; 2 596 palavras numa parte só |
| Q.04 | Constituição da matéria: estruturas de moléculas, íons e fórmulas químicas | 12 | qui-06, qui-07 | substancias, numero-atomico, ligacoes | 1.2 › Elemento, átomo e molécula (fórmula química); 2.2 › Íons; 3.1 › Fórmulas iônicas; 3.2 › Fórmula molecular e estrutural | cobre | lacunas: "Formação dos compostos iônicos" e "Ligações simples, duplas e triplas" |
| Q.05 | Interações entre as partículas: estruturas de sólidos, líquidos e gases | 15 | qui-02 | estados-fisicos | 1.1 › Partículas nos três estados; Mudanças de estado; **PF, PE e estado físico** | estados 1–2 | lacuna: "Ponto de fusão, ponto de ebulição e estado físico" (é o assunto de QUI-0032, 2022) |
| Q.06 | Compostos inorgânicos: metais, ligas, ácidos, bases de Arrhenius, óxidos, sais; importância e uso | 17 | qui-08, -09, -17, -18, -19 | ligacao-metalica, acidos, bases, sais, oxidos | 3.3; 4.1 a 4.4 (19 blocos) | metálica 1; ácidos 1; bases 1; sais 1; óxidos 1 | **lacunas:** Propriedades dos metais; Ionização; Classificação e fórmula dos ácidos e das bases; Ácidos e bases lado a lado; Sais solúveis e insolúveis; Óxidos importantes; **Ácido, base, sal ou óxido** (o molde de QUI-0003, 2026) |
| Q.07 | Ligações químicas: valências, cátions, ânions, fórmulas moleculares e estruturais | 20 | qui-06, qui-07 | distribuicao, ligacao-ionica, ligacao-covalente | 2.3 › Camada de valência; 3.1; 3.2 | iônica 1; covalente 1 | **o descritor mais citado**; lacunas: "Por que os átomos se ligam", "Formação dos compostos iônicos", "Ligações simples, duplas e triplas" |
| Q.08 | Misturas e substâncias: diferenciar por fórmulas, propriedades físicas e químicas | 20 | qui-01 (+ qui-15) | substancias, separacao | 1.2; 1.3; 1.1 › Propriedades da matéria, **Densidade** | substâncias 1; separação 1; estados 2 (Propriedades) | lacunas: "Densidade" (QUI-0019, -0024 e -0029 dependem dela), "Análise imediata", "Cristalização, sublimação e extração" (QUI-0089 é de extração por solvente) |
| Q.09 | Transformações físicas e químicas do cotidiano, correlacionadas às interações intermoleculares | 10 | qui-03 | fenomenos | 1.4 (4 blocos); 1.1 › Mudanças de estado | fenômenos 1 | lacuna: "Misturar ou reagir" |
| Q.10 | Reações químicas: equação química; neutralização; óxidos e chuva ácida | 4 | qui-10 | sais, oxidos, reacoes | 4.3 › Neutralização; 4.4 › Chuva ácida; 4.5 | sais, óxidos, reações | lacuna: "Reações das funções inorgânicas"; reações (3 537 palavras) numa parte só |
| Q.11 | Modelos para transformações: Dalton e a conservação do número de átomos | 3 | qui-11 | leis-ponderais (e reacoes) | 4.5 › Equação química, Balanceamento; 5.2 › Conservação dos átomos | leis 1 | ok |
| Q.12 | Dalton e a conservação da massa | 1 | qui-11 | leis-ponderais | 5.2 › Lei de Lavoisier; Conservação dos átomos | leis 1 | ok |
| Q.13 | Composição do solo, da água e do ar e questões ambientais | 6 | qui-12 | quimica-ambiental | 13.1 › Composição do ar, da água e do solo | ambiental 1 | ok |
| Q.14 | Ciclo da água e intervenção humana | 1 | qui-13 | quimica-ambiental | 13.1 › Ciclo da água e intervenção humana | ambiental 1 | ok |
| Q.15 | Tratamento da água: importância para a saúde | 2 | qui-14 | tratamento-de-agua | 13.1 › Tratamento da água | tratamento 1 | ok |
| Q.16 | Tratamento da água: operações (gradeamento, floculação, sedimentação, filtração) e processos (coagulação, desinfecção, fluoretação) | 1 | qui-14 | tratamento-de-agua | 13.1 › Tratamento da água | tratamento 1 | ok |

**Raio-x por subcapítulo (77 oficiais, 55 objetivas e 22 discursivas, 7 por ano):** Estados físicos 9; Ligação covalente 7; Modelos atômicos 6; Tabela periódica 6; Química ambiental 6 (3 delas de tratamento de água: QUI-0026, -0011, -0013); Ligação iônica 5; Separação de misturas 5; Substâncias e misturas 5; Ácidos 5; Distribuição eletrônica 4; Bases, Fenômenos, Número atômico e Sais 2 cada; Leis ponderais, Ligação metálica, Reações inorgânicas e Óxidos 1 cada. **Fora do Módulo I de hoje: 7** (Propriedades periódicas 3, Forças intermoleculares 3, Geometria molecular 1). **Dentro do Módulo I: 70; válidas 69** (QUI-0010, 2025, Fenômenos, foi anulada; QUI-0028, 2023, Química ambiental, teve só o item B anulado e continua valendo pelo item A).

Observações do raio-x que mexem no edital:
- **Separação de misturas** não é objeto do programa (a trilha justifica com `qui-15`), mas caiu em 5 anos seguidos (2016 a 2020) e nunca mais. **Distribuição eletrônica** também está fora do texto do edital (`qui-16`), com 4 oficiais (duas discursivas de Linus Pauling, 2016 e 2017).
- Desde 2024 a banca passou a cobrar os descritores da segunda e da terceira páginas (Q.10 a Q.16): 14 citações em 2024–2026, contra 4 antes (todas de Q.13). Reações, leis ponderais e tratamento de água ganharam peso.
- **6 discursivas pedem estrutura de Lewis** (2016 QUI-0108, 2017 QUI-0090, 2018 QUI-0076, 2020 QUI-0056 cita a definição de Lewis, 2021 QUI-0041, 2022 QUI-0034), 3 pedem **geometria molecular** dentro da discursiva e 2 são de **força dos ácidos** (QUI-0038, 2021; QUI-0023, 2023). Pelo edital de hoje, Lewis, geometria e polaridade são do Módulo II e força dos ácidos do Módulo III; a apostila do PISM I não os ensina (de propósito). Em 2022 a UFJF aceitou a fórmula estrutural no lugar da de Lewis (resposta oficial de QUI-0034). Decisão no item 3.
- QUI-0039 (2021) está classificada em "Modelos atômicos › Bohr", mas só pede para contar os elétrons por camada num desenho "segundo o modelo de Bohr": resolve-se com **Camadas eletrônicas** (2.3), que já cita Bohr como autor das camadas. As alternativas de QUI-0102 (2016) e QUI-0030 (2022) usam o nome "Rutherford-Bohr", que a apostila não menciona: vale uma frase na parte de Camadas eletrônicas.

### 1.2 O que está no cronograma (e no AE) mas fora do programa do Módulo I

São os **acréscimos do dono ao AE em 26/10/2026** ("além do edital do PISM I"; `ordem.md`). Conferido no PDF: o Módulo II tem "eletronegatividade e número de oxidação" (objeto Tabela periódica) e "regra do octeto e representação de Lewis"; o modelo de Bohr está no Módulo III.

| Subcapítulo | Partes no cronograma | AE (aulas previstas) | Teoria que o AE usa | Medida dessa teoria | Situação |
|---|--:|---|---|---|---|
| Modelo atômico de Bohr | 2 | modelo-de-bohr (2) | `pism3/quimica/cap02` › 2.1 inteira | 6 blocos, 3 437 palavras, 5 exemplos, 7 figuras (ondas, espectro, Bohr, saltos, teste de chama) | **Módulo III**; o cronograma do PISM III já tem "Modelos atômicos" |
| Eletronegatividade | 1 | eletronegatividade (2) | `pism2/quimica/cap02` › 2.5 inteira | 3 blocos, 1 373 palavras, 4 exemplos | **Módulo II**; o cronograma do PISM II já tem "Propriedades periódicas" |
| Número de oxidação | 1 | numero-de-oxidacao (2) | `pism2/quimica/cap03` › 3.7 › Cálculo do Nox | 1 bloco, 600 palavras, 1 exemplo | **Módulo II**; o cronograma do PISM II já tem "Oxirredução e número de oxidação" |

A apostila do PISM I confirma: Bohr e o modelo atual saíram (Bohr é do Módulo III; plano, 09/11/2026), e eletronegatividade, Nox e Lewis ficaram no PISM II. A trilha do sistema (`editais.json`) também não tem nenhum dos três. O AE pode continuar com essas unidades (serve à escola); os slides do PISM I não precisam acompanhar, porque os mesmos assuntos já estão previstos nos slides do PISM II e do PISM III.

Também fora do texto do programa, mas **dentro da apostila** (excessos, como na Física e na Matemática): Separação de misturas inteira (`qui-15`; apoia "diferenciar misturas por propriedades físicas" e o tratamento de água), com Análise imediata e Cristalização, sublimação e extração; Distribuição eletrônica inteira, com o diagrama de Linus Pauling (decisão do dono de 13/10/2026); Isótopos, isóbaros e isótonos (o programa os põe no Módulo III; ficaram porque explicam a massa atômica); Matéria e energia; Densidade; misturas eutéticas e azeotrópicas; Histórico da tabela periódica; Simples troca e reatividade (qualitativa); Sais solúveis e insolúveis (tabela de solubilidade, apoio da dupla troca). A regra "conteúdo completo" manda pôr nos slides.

### 1.3 Item do programa sem teoria na apostila

**Nenhum descritor fica sem teoria.** As lacunas reais são de conteúdo que a prova já cobrou e que o edital de hoje manda para outro módulo (Lewis, geometria, polaridade e forças intermoleculares no Módulo II; força dos ácidos e indicadores no Módulo III), listadas no item 1.1. Pela decisão de 18/10/2026 (cada questão vale pelo módulo do edital atual), não entram como teoria do PISM I.

---

## 2. AE × cronograma × apostila do curso

### 2.1 Capítulos
| AE (volumes) e cronograma | Apostila e sistema (Banco de questões) | Trilha | Observação |
|---|---|---|---|
| 1 Matéria e **suas** transformações | Cap. 1 Matéria e transformações | Matéria e transformações | só o nome difere; a Química do IF usa "Matéria e transformações" |
| 2 Estrutura atômica | Cap. 2 Estrutura atômica | igual | igual |
| 3 Ligações químicas | Cap. 3 Ligações químicas | igual | igual |
| 4 Funções inorgânicas | Cap. 4 Funções inorgânicas | igual | igual |
| 5 **Estequiometria e ambiente** | Cap. 5 Estequiometria (só 5.2) + Cap. 13 Química ambiental | Estequiometria; Química ambiental | o AE junta dois capítulos pequenos |

O capítulo decide os blocos "Questões do PISM". Com os capítulos do sistema, Estequiometria ficaria com **1 oficial** e Química ambiental com 3 (ou 6, se o tratamento de água voltar para lá): blocos pequenos demais. **Aqui, ao contrário da Matemática, os capítulos do AE são os melhores.**

### 2.2 Ordem dos subcapítulos
| | AE e cronograma | Apostila do curso | Trilha (`editais.json`) |
|---|---|---|---|
| Cap. 1 | Estados → Substâncias → Separação → **Tratamento de água** → Fenômenos | 1.1 Estados → 1.2 Substâncias → 1.3 Separação → 1.4 Fenômenos (tratamento só em 13.1, no fim) | **Substâncias** → Separação → Estados → Fenômenos |
| Cap. 2 | Modelos → **Bohr** → Número atômico → Distribuição → Tabela → **Eletronegatividade** | 2.1 Modelos → 2.2 Número atômico → 2.3 Distribuição → 2.4 Tabela | Modelos → **Tabela** (com número atômico e massa) → Distribuição |
| Cap. 3 | Iônica → Covalente → Metálica | igual | igual |
| Cap. 4 | **Nox** → Ácidos → Bases → Sais → Óxidos → Reações | Ácidos → Bases → Sais → Óxidos → Reações | Ácidos → Bases → Sais → Óxidos → Reações |
| Cap. 5 | Leis ponderais → Química ambiental | 5.2 Leis ponderais; 13.1 Química ambiental (com tratamento) | Leis ponderais → Composição → Ciclo da água → Tratamento |

Observações:
- Fora os três acréscimos, **a ordem do AE é a da apostila**, com uma única troca: o tratamento de água logo depois de Separação de misturas (acréscimo do dono, 26/10/2026). Faz sentido: decantação e filtração acabaram de ser vistas. Cuidado na parte: o bloco "Tratamento da água" distingue **operações (físicas)** de **processos (químicos)**, ideia que só vem formalizada em Fenômenos físicos e químicos, e mostra a equação da coagulação ($\ce{Al2(SO4)3 + 3Ca(OH)2 -> ...}$), que só se lê em Funções inorgânicas. No slide, a equação entra "só mostrada" (como a da combustão em 1.4) e operação × processo entra pela pergunta "a etapa só separa ou acrescenta uma substância que reage?", como no exemplo da apostila.
- A trilha põe Substâncias antes de Estados físicos e a Tabela antes da Distribuição. Para os slides vale o AE (regra do `CLAUDE.md`); a trilha é só o caminho visual do aluno.
- **Dentro dos subcapítulos**, a proposta segue a ordem dos blocos da apostila (o cronograma tem "Decantação e filtração"; a apostila, "Filtração e decantação").
- **Nomes (`t`)** batem com a apostila, fora o capítulo 1 ("Matéria e suas transformações" no AE e no cronograma).

### 2.3 Blocos da apostila que não entram em nenhuma parte do cronograma (21 de 80)
- **1.1 Estados físicos:** Matéria e energia; Ponto de fusão, ponto de ebulição e estado físico; **Densidade**.
- **1.3 Separação de misturas:** Análise imediata; Cristalização, sublimação e extração.
- **1.4 Fenômenos:** Misturar ou reagir.
- **2.3 Distribuição eletrônica:** Distribuição em subníveis (o cronograma usa os nomes de 13/10/2026: "Diagrama de Linus Pauling" e "Camadas, valência e íons nos subníveis"; os blocos de hoje são Subníveis e o diagrama de Linus Pauling, Distribuição em subníveis e Distribuição de íons nos subníveis).
- **2.4 Tabela periódica:** Histórico da tabela periódica; **Nomes e símbolos dos elementos**.
- **3.1 Ligação iônica:** Por que os átomos se ligam; Formação dos compostos iônicos.
- **3.2 Ligação covalente:** Ligações simples, duplas e triplas.
- **3.3 Ligação metálica:** Propriedades dos metais.
- **4.1 Ácidos:** Ionização; Classificação e fórmula dos ácidos.
- **4.2 Bases:** Classificação e fórmula das bases; Ácidos e bases lado a lado.
- **4.3 Sais:** Sais solúveis e insolúveis.
- **4.4 Óxidos:** Óxidos importantes; Ácido, base, sal ou óxido.
- **4.5 Reações inorgânicas:** Reações das funções inorgânicas.

Sem lacuna: 1.2 Substâncias e misturas, 2.1 Modelos atômicos (pronta), 2.2 Número atômico e de massa, 5.2 Leis ponderais e 13.1 Química ambiental (com tratamento). "Tipos de reação" do cronograma junta 3 blocos (Síntese e análise; Simples troca e reatividade; Dupla troca); "Propriedades dos compostos moleculares" é o bloco "Compostos moleculares e compostos iônicos".

**Partes do cronograma sem bloco na apostila (4 de 26):** Bohr 1 e 2, Eletronegatividade e Número de oxidação (item 1.2).

**O cronograma atual está coerente com a apostila?** Não. Ele foi feito com a lista de 12/10/2026 (antes da teoria de 09/11/2026, que dobrou o texto) e com os acréscimos do AE: 21 blocos sem parte, 4 partes sem bloco, nomes de 4 tópicos desatualizados e partes muito acima da régua (Reações inorgânicas com 3 537 palavras numa parte; Tabela periódica 2 596; Óxidos 2 474; Sais 2 251; Separação 2 119; Ácidos 2 115). A **ordem**, essa sim, é a do AE e está certa.

### 2.4 Tamanho de cada subcapítulo e partes necessárias

**Medida:** palavras de cada bloco `Teoria:` contadas como na Física e na Matemática (texto inteiro, com as fórmulas; sem as linhas `[IMAGEM]`); exemplos = caixas `::: exemplo`; figuras = `[IMAGEM]`. Total: **38 654 palavras, 71 exemplos, 59 figuras, 80 blocos**. A Química tem poucas contas: os exemplos são de classificação, leitura de fórmula, distribuição e balanceamento.

**Régua:** na Física do PISM I, de 1 000 a 1 350 palavras e até 3 exemplos por parte de 20 min (12 a 20 telas, 2 a 4 questões). A Química do IF pronta ficou em 12 a 16 telas por parte (média 14), cerca de 75 palavras por tela e 2 ou 3 questões, ou seja, o mesmo volume de texto por parte da Física. A densidade da Química é média, como a da Física. A única parte pronta do PISM I (Modelos atômicos, 1 833 palavras) ficou com 24 telas: passou da régua. Regra usada: **número de partes ≈ palavras ÷ 1 200** (arredondado), **nenhuma parte acima de ~1 500 palavras**, até 3 exemplos (4 só em Sais, onde são curtos), sempre cortando entre blocos e na ordem da apostila.

| Subcap. | Palavras | Exemplos | Figuras | Blocos | Oficiais PISM I | Partes no cronograma | Partes propostas |
|---|--:|--:|--:|--:|--:|--:|--:|
| 1.1 Estados físicos | 3 436 | 5 | 6 | 7 | 9 | 2 | 3 |
| 1.2 Substâncias e misturas | 1 862 | 4 | 3 | 4 | 5 | 1 | 2 |
| 1.3 Separação de misturas | 2 119 | 2 | 6 | 5 | 5 | 1 | 2 |
| Tratamento de água (13.1, 3º bloco) | 486 | 1 | 1 | 1 | 3 | 1 | 1 |
| 1.4 Fenômenos físicos e químicos | 1 452 | 2 | 2 | 4 | 2 (1 anulada) | 1 | 1 |
| 2.1 Modelos atômicos | 1 833 | 2 | 6 | 3 | 6 | 1 (pronta) | 1 (pronta) |
| 2.2 Número atômico e de massa | 2 356 | 5 | 3 | 4 | 2 | 2 | 2 |
| 2.3 Distribuição eletrônica | 2 451 | 5 | 3 | 5 | 4 | 2 | 2 |
| 2.4 Tabela periódica | 2 596 | 4 | 3 | 5 | 6 | 1 | 2 |
| 3.1 Ligação iônica | 1 899 | 4 | 5 | 5 | 5 | 1 | 2 |
| 3.2 Ligação covalente | 1 762 | 4 | 3 | 4 | 7 | 1 | 2 |
| 3.3 Ligação metálica | 1 614 | 3 | 2 | 3 | 1 | 1 | 2 |
| 4.1 Ácidos | 2 115 | 4 | 4 | 5 | 5 (2 de força dos ácidos) | 1 | 2 |
| 4.2 Bases | 1 743 | 4 | 1 | 5 | 2 | 1 | 2 |
| 4.3 Sais | 2 251 | 6 | 1 | 4 | 2 | 1 | 2 |
| 4.4 Óxidos | 2 474 | 5 | 3 | 5 | 1 | 1 | 2 |
| 4.5 Reações inorgânicas | 3 537 | 5 | 4 | 6 | 1 | 1 | 3 |
| 5.2 Leis ponderais | 1 668 | 4 | 2 | 3 | 1 | 1 | 2 |
| 13.1 Química ambiental (sem o tratamento) | 1 000 | 2 | 1 | 2 | 3 | 1 | 1 |
| **Total dentro do programa** | **38 654** | **71** | **59** | **80** | **70** | **22** | **36** |
| (Bohr, teoria do PISM III) | 3 437 | 5 | 7 | 6 | 0 (QUI-0039 é de camadas) | 2 | 0 ou 2 |
| (Eletronegatividade, teoria do PISM II) | 1 373 | 4 | 2 | 3 | 0 (as 3 de propriedades periódicas são do Módulo II) | 1 | 0 ou 1 |
| (Número de oxidação, teoria do PISM II) | 600 | 1 | 0 | 1 | 0 | 1 | 0 ou 1 |

Medida bloco a bloco (palavras / exemplos / figuras):
- **1.1** Matéria e energia 324/0/0 · As partículas nos três estados 410/0/1 · Mudanças de estado 493/0/1 · Gráficos de mudança de estado 583/1/2 · Ponto de fusão, ponto de ebulição e estado físico 426/1/1 · Propriedades da matéria 402/0/0 · Densidade 798/3/1
- **1.2** Elemento, átomo e molécula 530/1/0 · Substância simples e composta 411/1/1 · Misturas homogêneas e heterogêneas 344/0/1 · Sistemas e fases 577/2/1
- **1.3** Análise imediata 358/0/0 · Filtração e decantação 397/0/3 · Centrifugação e outros métodos 330/1/0 · Destilação simples e fracionada 513/1/2 · Cristalização, sublimação e extração 521/0/1
- **1.4** Fenômeno físico e fenômeno químico 484/1/1 · Misturar ou reagir 226/1/1 · Evidências de reação química 337/0/0 · Propriedades físicas e químicas 405/0/0
- **2.1** Dalton 590/1/2 · Thomson 407/0/1 · Rutherford 836/1/3
- **2.2** Partículas subatômicas 483/1/0 · Íons 544/1/1 · Isótopos, isóbaros e isótonos 539/1/1 · Massa atômica 790/2/1
- **2.3** Camadas eletrônicas 533/1/1 · Camada de valência 433/1/0 · Subníveis e o diagrama de Linus Pauling 457/0/1 · Distribuição em subníveis 546/2/1 · Distribuição de íons nos subníveis 482/1/0
- **2.4** Histórico da tabela periódica 535/1/0 · Organização em grupos e períodos 629/2/2 · Famílias 362/0/0 · Metais, ametais e gases nobres 465/1/1 · Nomes e símbolos dos elementos 605/0/0
- **3.1** Por que os átomos se ligam 424/0/0 · Formação dos compostos iônicos 385/1/2 · Cátions, ânions e valência 225/0/1 · Fórmulas iônicas 435/2/0 · Propriedades dos compostos iônicos 430/1/2
- **3.2** Compartilhando elétrons 496/0/1 · Ligações simples, duplas e triplas 300/1/0 · Fórmula molecular e fórmula estrutural 390/2/2 · Compostos moleculares e compostos iônicos 576/1/0
- **3.3** Modelo do mar de elétrons 355/0/2 · Propriedades dos metais 486/1/0 · Ligas metálicas 773/2/0
- **4.1** Ionização 563/1/2 · Conceito de Arrhenius e ionização 314/1/1 · Classificação e fórmula dos ácidos 296/1/1 · Nomenclatura dos ácidos 406/1/0 · Ácidos do cotidiano 536/0/0
- **4.2** Conceito de Arrhenius e dissociação 305/0/1 · Classificação e fórmula das bases 284/1/0 · Nomenclatura das bases 334/1/0 · Bases do cotidiano 404/1/0 · Ácidos e bases lado a lado 416/1/0
- **4.3** Reação de neutralização 635/2/1 · Nomenclatura dos sais 586/2/0 · Sais solúveis e insolúveis 338/1/0 · Sais do cotidiano 692/1/0
- **4.4** Nomenclatura dos óxidos 501/1/0 · Óxidos ácidos e básicos 507/1/0 · Óxidos importantes 446/0/1 · Ácido, base, sal ou óxido 397/2/1 · Chuva ácida 623/1/1
- **4.5** Equação química 540/0/1 · Balanceamento 751/2/0 · Síntese e análise 387/0/1 · Simples troca e reatividade 504/1/1 · Dupla troca 641/1/1 · Reações das funções inorgânicas 714/1/0
- **5.2** Lei de Lavoisier 517/2/0 · Sistema aberto e sistema fechado 472/1/1 · Conservação dos átomos pelo modelo de Dalton 679/1/1
- **13.1** Composição do ar, da água e do solo 470/1/0 · Ciclo da água e intervenção humana 530/1/1 · Tratamento da água 486/1/1

### 2.5 Lista completa proposta (formato do cronograma: `sub` · `t` · `top`)

Ordem do AE (sem os três acréscimos), capítulos do AE, numeração dentro do subcapítulo. Entre parênteses: palavras / exemplos. Subcapítulo de uma parte só leva na capa o nome do capítulo e o do subcapítulo no h1 (como `modelos-atomicos.html`, que o `build.py` acha pelo `assunto` = capítulo e `titulo` = `t`).

**Capítulo 1 · Matéria e transformações (9 partes)**
1. `estados-fisicos` · Estados físicos · 1 de 3: Matéria e energia; As partículas nos três estados; Mudanças de estado (1 227 / 0; figuras animadas fazem o papel do exemplo)
2. `estados-fisicos` · Estados físicos · 2 de 3: Gráficos de mudança de estado; Ponto de fusão, ponto de ebulição e estado físico (1 009 / 2)
3. `estados-fisicos` · Estados físicos · 3 de 3: Propriedades da matéria; Densidade (1 200 / 3)
4. `substancias-e-misturas` · Substâncias e misturas · 1 de 2: Elemento, átomo e molécula; Substância simples e composta (941 / 2)
5. `substancias-e-misturas` · Substâncias e misturas · 2 de 2: Misturas homogêneas e heterogêneas; Sistemas e fases (921 / 2)
6. `separacao-de-misturas` · Separação de misturas · 1 de 2: Análise imediata; Filtração e decantação; Centrifugação e outros métodos (1 085 / 1)
7. `separacao-de-misturas` · Separação de misturas · 2 de 2: Destilação simples e fracionada; Cristalização, sublimação e extração (1 034 / 1)
8. `tratamento-de-agua` · Tratamento de água · parte única: Tratamento da água (486 / 1; parte curta, completada com as questões e a figura animada da ETA)
9. `fenomenos-fisicos-e-quimicos` · Fenômenos físicos e químicos · parte única: Fenômeno físico e fenômeno químico; Misturar ou reagir; Evidências de reação química; Propriedades físicas e químicas (1 452 / 2; no limite)
- Matéria e transformações · Questões do PISM (23 válidas: estados 9, substâncias 5, separação 5, tratamento 3, fenômenos 1)

**Capítulo 2 · Estrutura atômica (7 partes)**
10. `modelos-atomicos` · Modelos atômicos · parte única: Dalton; Thomson; Rutherford (1 833 / 2; **pronta**, 24 telas)
11. `numero-atomico-e-de-massa` · Número atômico e de massa · 1 de 2: Partículas subatômicas; Íons (1 027 / 2)
12. idem · 2 de 2: Isótopos, isóbaros e isótonos; Massa atômica (1 329 / 3)
13. `distribuicao-eletronica` · Distribuição eletrônica · 1 de 2: Camadas eletrônicas; Camada de valência (966 / 2; com a frase "Rutherford-Bohr" e a figura de camadas de QUI-0039)
14. idem · 2 de 2: Subníveis e o diagrama de Linus Pauling; Distribuição em subníveis; Distribuição de íons nos subníveis (1 485 / 3; no limite)
15. `tabela-periodica` · Tabela periódica · 1 de 2: Histórico da tabela periódica; Organização em grupos e períodos (1 164 / 3)
16. idem · 2 de 2: Famílias; Metais, ametais e gases nobres; Nomes e símbolos dos elementos (1 432 / 1)
- Estrutura atômica · Questões do PISM (18: modelos 6, tabela 6, distribuição 4, número atômico 2)

**Capítulo 3 · Ligações químicas (6 partes)**
17. `ligacao-ionica` · Ligação iônica · 1 de 2: Por que os átomos se ligam; Formação dos compostos iônicos; Cátions, ânions e valência (1 034 / 1)
18. idem · 2 de 2: Fórmulas iônicas; Propriedades dos compostos iônicos (865 / 3)
19. `ligacao-covalente` · Ligação covalente · 1 de 2: Compartilhando elétrons; Ligações simples, duplas e triplas (796 / 1)
20. idem · 2 de 2: Fórmula molecular e fórmula estrutural; Compostos moleculares e compostos iônicos (966 / 3; molde de discursiva "represente a fórmula estrutural", com a nota de que a UFJF aceitou a estrutural no lugar da de Lewis em 2022)
21. `ligacao-metalica` · Ligação metálica · 1 de 2: Modelo do mar de elétrons; Propriedades dos metais (841 / 1)
22. idem · 2 de 2: Ligas metálicas (773 / 2)
- Ligações químicas · Questões do PISM (13: covalente 7, iônica 5, metálica 1; nas discursivas com item de Lewis ou geometria, decidir no estudo das questões)

**Capítulo 4 · Funções inorgânicas (11 partes)**
23. `acidos` · Ácidos · 1 de 2: Ionização; Conceito de Arrhenius e ionização; Classificação e fórmula dos ácidos (1 173 / 3)
24. idem · 2 de 2: Nomenclatura dos ácidos; Ácidos do cotidiano (942 / 1)
25. `bases` · Bases · 1 de 2: Conceito de Arrhenius e dissociação; Classificação e fórmula das bases; Nomenclatura das bases (923 / 2)
26. idem · 2 de 2: Bases do cotidiano; Ácidos e bases lado a lado (820 / 2)
27. `sais` · Sais · 1 de 2: Reação de neutralização; Nomenclatura dos sais (1 221 / 4, exemplos curtos)
28. idem · 2 de 2: Sais solúveis e insolúveis; Sais do cotidiano (1 030 / 2)
29. `oxidos` · Óxidos · 1 de 2: Nomenclatura dos óxidos; Óxidos ácidos e básicos (1 008 / 2)
30. idem · 2 de 2: Óxidos importantes; Ácido, base, sal ou óxido; Chuva ácida (1 466 / 3; no limite)
31. `reacoes-inorganicas` · Reações inorgânicas · 1 de 3: Equação química; Balanceamento (1 291 / 2)
32. idem · 2 de 3: Síntese e análise; Simples troca e reatividade (891 / 1)
33. idem · 3 de 3: Dupla troca; Reações das funções inorgânicas (1 355 / 2)
- Funções inorgânicas · Questões do PISM (11: ácidos 5, bases 2, sais 2, óxidos 1, reações 1; 9 se as 2 de força dos ácidos saírem)

**Capítulo 5 · Estequiometria e ambiente (3 partes)**
34. `leis-ponderais` · Leis ponderais · 1 de 2: Lei de Lavoisier; Sistema aberto e sistema fechado (989 / 3)
35. idem · 2 de 2: Conservação dos átomos pelo modelo de Dalton (679 / 1; os descritores Q.11 e Q.12, em alta desde 2024)
36. `quimica-ambiental` · Química ambiental · parte única: Composição do ar, da água e do solo; Ciclo da água e intervenção humana (1 000 / 2)
- Estequiometria e ambiente · Questões do PISM (4: química ambiental 3, leis ponderais 1)

**Total: 36 partes** (9 + 7 + 6 + 11 + 3), 35 novas e 1 pronta. Cenários: **40** com os três acréscimos do AE (Bohr 2 partes depois de Modelos atômicos; Eletronegatividade 1 parte no fim de Estrutura atômica; Nox 1 parte abrindo Funções inorgânicas); **37** se Modelos atômicos for refeita em 2 partes (Dalton e Thomson, 997 / 1 · Rutherford, 836 / 1).

Blocos "Questões do PISM" (só para dar o tamanho; o estudo das questões fecha a lista): 69 oficiais válidas. No ritmo da Física (5 a 7 por bloco, discursivas contando mais, algumas sobras para as partes), seriam cerca de **10 a 11 blocos**: Matéria e transformações 3, Estrutura atômica 3, Ligações químicas 2, Funções inorgânicas 2, Estequiometria e ambiente 1.

### 2.6 Os acréscimos do AE (Bohr, eletronegatividade, Nox): os dois cenários

| | Sem os acréscimos (recomendado) | Com os acréscimos |
|---|---|---|
| Partes | 36 | 40 (Bohr 2, Eletronegatividade 1, Nox 1, como no cronograma de hoje) |
| Fonte do conteúdo | só a apostila do PISM I | teorias do PISM III (2.1: ondas, espectro, Bohr, saltos, teste de chama; 3 437 palavras, mais do que 2 partes pela régua) e do PISM II (2.5 inteira; 3.7 › Cálculo do Nox) |
| Questões | Modelo do PISM I | nenhuma oficial do Módulo I; Modelo do PISM II e III ou dos lotes AE |
| A favor | segue o programa do Módulo I, a apostila do curso e a trilha; mesma lógica que tirou logaritmos da Matemática; não duplica slides que o PISM II e o PISM III já preveem (Propriedades periódicas, Oxirredução e Nox, Modelos atômicos); ~1 h 20 a menos de vídeo | o AE da escola tem as três unidades (acréscimo do dono, 26/10/2026); o professor do AE teria tudo na mesma sequência |
| Contra | o aluno do AE não acha esses três slides na sequência do PISM I | contraria o programa e a regra "o conteúdo sai da apostila do curso"; tempo de aula para o que o Módulo I não cobra; slides em dobro com o PISM II e o PISM III |

**Recomendação: sem os acréscimos.** O AE continua com as unidades (a escola dá), e o professor usa os slides do PISM II e do PISM III quando existirem. O que a prova do PISM I usa disso já está na apostila: as camadas de Bohr (Camadas eletrônicas), "elétrons de valência" e "o metal tende a perder elétrons" (Tabela periódica e Ligação iônica). Se o dono quiser manter, a recomendação é fazer as 4 partes como material à parte (ex.: `aulas/quimica/pism1/extra-…`), fora da numeração do PISM I.

### 2.7 Onde a proposta diverge do cronograma atual (26 → 36)
| Subcapítulo | Cronograma | Proposta | Motivo |
|---|--:|--:|---|
| Estados físicos | 2 | 3 | 3 436 palavras, 7 blocos; entram Matéria e energia, PF/PE e estado físico e Densidade (Q.05 e Q.08) |
| Substâncias e misturas | 1 | 2 | 1 862 palavras; descritor Q.08 (20 citações) |
| Separação de misturas | 1 | 2 | 2 119 palavras; entram Análise imediata e Cristalização, sublimação e extração (QUI-0089) |
| Tabela periódica | 1 | 2 | 2 596 palavras; entram Histórico e **Nomes e símbolos** (o próprio texto do Q.03) |
| Ligação iônica, covalente, metálica | 1 cada | 2 cada | 1 899, 1 762 e 1 614 palavras; entram Por que os átomos se ligam, Formação dos iônicos, Ligações simples, duplas e triplas, Propriedades dos metais (Q.07, o descritor mais citado) |
| Ácidos, Bases, Sais, Óxidos | 1 cada | 2 cada | de 1 743 a 2 474 palavras; entram Ionização, Classificação e fórmula, Ácidos e bases lado a lado, Sais solúveis, Óxidos importantes e Ácido, base, sal ou óxido (Q.06) |
| Reações inorgânicas | 1 | 3 | o maior subcapítulo (3 537 palavras); entra Reações das funções inorgânicas (Q.10) |
| Leis ponderais | 1 | 2 | 1 668 palavras; Q.11 e Q.12 caíram em 2024, 2025 e 2026 |
| Bohr, Eletronegatividade, Nox | 4 | 0 | fora do Módulo I (item 2.6; decisão do dono) |
| Modelos, Número atômico, Distribuição, Tratamento, Fenômenos, Química ambiental | 1, 2, 2, 1, 1, 1 | iguais | mesmo número; Distribuição com os nomes novos dos blocos |

**Se o dono quiser menos partes** (33), os candidatos são os subcapítulos pouco cobrados e perto do limite: Ligação metálica em 1 parte (1 614 palavras, 1 oficial), Bases em 1 (1 743, 2 oficiais) e Leis ponderais em 1 (1 668, 1 oficial). Cada um passa da régua em 200 a 300 palavras: as partes ficariam com 22 a 24 telas, como Modelos atômicos.
**Se quiser mais folga onde a prova pesa:** Fenômenos (1 452) em 2 partes (Fenômeno físico e químico + Misturar ou reagir, 710 · Evidências + Propriedades físicas e químicas, 742) e Distribuição 2 de 2 (1 485) ou Óxidos 2 de 2 (1 466) divididas, chegando a 38 ou 39.

### 2.8 Outros pontos achados
- **Tempo disponível:** PISM I online 2027, Química às quartas, 1 h, de 09/06 a 08/12/2027: **27 aulas** (Teia, decisão de 06/11/2026; nenhum feriado cai em quarta). 36 partes de 20 min dão **12 h**; os blocos do PISM (69 oficiais, 29% discursivas, ~4 a 5 min cada com resolução) **cerca de 5 h**. Total ~17 h de 27 h: cabe com ~10 h para exercícios e revisão. Com os acréscimos do AE, ~18 h.
- **Modelos atômicos (pronta):** 24 telas para 1 833 palavras, acima das 12 a 20 telas da Física e das 12 a 16 da Química do IF. A régua pediria 2 partes. Como já está pronta, com resolução do professor (A24, 12/11/2026), a recomendação é mantê-la como parte única. O último slide anuncia "A seguir: O modelo de Bohr": sem Bohr, deve passar a anunciar Número atômico e de massa.
- **Oficiais com problema:** QUI-0010 (2025, Fenômenos) **anulada**; QUI-0028 (2023, Química ambiental) com o item B anulado (usar só o item A, com nota). Nenhuma com gabarito trocado pelo Quarks.
- **7 oficiais de assuntos do Módulo II** (propriedades periódicas 3, forças intermoleculares 3, geometria 1) ficam fora dos blocos do PISM I pela decisão de 18/10/2026. As 2 de força dos ácidos (Módulo III pela apostila) e as discursivas com item de Lewis ou geometria precisam de critério no estudo das questões (sair, ou entrar só com os itens do Módulo I e nota).
- **Questões Modelo:** há lote para todo subcapítulo da apostila (10 no lote base, mais 60 em n1-a e n1-b; 20 a mais em n2 de Estados, Substâncias, Número atômico e Distribuição; 30 no lote base de Química ambiental; 10 de Linus Pauling) e os "Modelo Livros" (`sala-q1c*`, `ex-q1c*`, 334 questões). Nenhum subcapítulo da proposta fica curto de Modelo PISM I. Tratamento de água usa o lote de Química ambiental.
- **Nome do capítulo 1:** "Matéria e suas transformações" (AE e cronograma) × "Matéria e transformações" (apostila, sistema, trilha e Química do IF). Aparece na capa das partes únicas (Tratamento de água, Fenômenos) e no bloco do PISM.

---

## 3. Falhas encontradas (anotadas, não corrigidas: estudo só de leitura)

1. **`cronograma.json` (`pism1/quimica`) desatualizado em relação à apostila de 09/11/2026:** 21 blocos sem parte, tópicos com nomes antigos ("Diagrama de Linus Pauling", "Camadas, valência e íons nos subníveis", "Decantação e filtração", "Propriedades dos compostos moleculares") e partes muito acima da régua (item 2.3). Corrige-se quando o dono decidir a lista (item 4, decisão 10).
2. **Oficiais com o módulo marcado de modo desigual:** só QUI-0068 (2019) e QUI-0033 (2022) têm `Módulo: PISM II`. QUI-0071 (2018, energia de ionização) e QUI-0031 (2022, raio atômico) estão em "Propriedades periódicas" com descritor `PISM1-Q.03` e sem `Módulo:`; QUI-0070 (2019), QUI-0042 (2021) e QUI-0025 (2023) estão em "Forças intermoleculares" (Módulo II no PDF) também sem `Módulo:`. Além disso, raio atômico e energia de ionização não estão em nenhum módulo do programa (o `plano.md` os põe como "fora do programa"), mas QUI-0068 foi marcada PISM II. Arquivos: `apostilas/questoes/oficiais/pism1/{2018,2019,2021,2022,2023}/dia1-quimica.md`.
3. **Lote Modelo `pism1-quimica-forcas-intermoleculares.md` com `Módulo: PISM I`**, embora o próprio cabeçalho avise que o plano põe forças intermoleculares no Módulo II e os lotes irmãos (`-propriedades-periodicas`, `-geometria-molecular`) estejam como PISM II.
4. **`modelos-atomicos.html` (pronta):** o slide final anuncia "O modelo de Bohr", que não está na apostila do PISM I (Módulo III); e a parte tem 24 telas, acima do padrão (item 2.8).
5. **`plano.md` da apostila:** a tabela "Capítulos e subcapítulos" e a "Conferência dos capítulos gravados" ainda descrevem 12/10/2026 (ex.: 1.1 com 4 blocos e 1 293 palavras; hoje são 7 blocos e 3 436). O plano avisa que é histórico, mas engana quem lê só a tabela (mesmo caso da Matemática).
6. **No brief deste estudo:** a Química do IF tem **25 partes** e 5 arquivos de bloco, não 31. O `cronograma.json` (`if/quimica`) prevê 7 blocos (um 2º bloco em Matéria e em Funções inorgânicas, com 4 e 2 questões) que ainda não têm arquivo; o `questoes-if.md` já diz que só o bloco 1 de cada capítulo existe.

---

## 4. Decisões do dono

| # | Decisão | Recomendação |
|---|---|---|
| 1 | **Bohr, eletronegatividade e Nox** (acréscimos do AE de 26/10/2026; teorias do PISM III e do PISM II) nos slides do PISM I | **Não incluir** (36 partes). Ficam no AE para a escola; o professor usa os slides do PISM II e do PISM III. Se quiser manter, fazer as 4 partes à parte, fora da numeração do PISM I (item 2.6) |
| 2 | **Lewis, geometria e força dos ácidos** (6 discursivas antigas pedem Lewis; 2 oficiais de força dos ácidos), que o edital de hoje põe no Módulo II e no Módulo III | **Não acrescentar teoria.** Na parte "Fórmula molecular e fórmula estrutural", mostrar que a UFJF aceitou a fórmula estrutural no lugar da de Lewis (2022). No estudo das questões, usar dessas oficiais só os itens do Módulo I, com nota |
| 3 | **Número de partes** | **36**, pela régua da Física e da Química do IF. Alternativas: 33 (Ligação metálica, Bases e Leis ponderais em 1 parte cada) ou 38 a 39 (Fenômenos, Distribuição 2 e Óxidos 2 divididas) |
| 4 | **Capítulos** | **Os 5 do AE**: Matéria e transformações → Estrutura atômica → Ligações químicas → Funções inorgânicas → Estequiometria e ambiente. Juntar Estequiometria e Química ambiental evita um bloco do PISM com 1 oficial |
| 5 | **Nome do capítulo 1** | "Matéria e transformações" (apostila, sistema, trilha e Química do IF), no lugar de "Matéria e suas transformações" |
| 6 | **Ordem** | **A do AE**, com o Tratamento de água logo depois de Separação de misturas, como o dono decidiu; dentro de cada subcapítulo, a ordem dos blocos da apostila |
| 7 | **Excessos da apostila** (Separação de misturas, Linus Pauling, isótopos, densidade, eutéticas e azeotrópicas, histórico da tabela, sais solúveis, reatividade) | **Manter** (conteúdo completo; já contados nas 36) |
| 8 | **Modelos atômicos (pronta, 24 telas)** | **Manter como parte única**; só trocar o "A seguir" de Bohr por Número atômico e de massa se a decisão 1 tirar Bohr |
| 9 | **Oficiais com problema** | QUI-0010 (anulada) **sai**; QUI-0028 **fica só com o item A**, com nota do item B anulado |
| 10 | **Cronograma** | Depois das decisões: atualizar `cronograma.json` (36 partes e ~10 a 11 blocos) e criar a seção da Química no `questoes-pism1.md` com blocos e sobras, como na Física e na Matemática |
