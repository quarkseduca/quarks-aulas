# Estudo · Edital × AE × apostila × slides · Física PISM II

Feito em 06/12/2026, só leitura (nada criado nem gravado nos repositórios, fora este relatório). Molde: `../estudo-pism1-fisica/estudo-edital.md` (e o da Química do PISM I, o mais recente).

**Decisões do dono já tomadas (05/12/2026), aplicadas aqui:**
- As questões dos slides **não precisam estar na apostila** (Modelo do banco ou oficiais); **gêmeas nunca** entram nos slides. A teoria e os exemplos continuam saindo da apostila do curso.
- Subcapítulo com poucas Modelo PISM II pode completar com outros modelos (Modelo IF, exercícios em sala `sala-*`, lotes AE, Portal), anotado nas notas. Sem repetir questão entre partes e blocos; as questões dos blocos "Questões do PISM" ficam reservadas.
- Só ângulos notáveis; conteúdo completo da apostila (nos três estudos do PISM I o dono manteve os excessos); blocos "Questões do PISM" no fim de cada capítulo, de 1 a 4 conforme o número de oficiais; molde de discursiva.

Fontes lidas:
- Programa: `quarks-cerebro/apostilas/programas/fisica-pism.txt`, págs. 75 a 79 (Módulo II): 5 tópicos estruturantes, 32 objetos do conhecimento e 42 descritores, [19] a [60]. Os códigos `PISM2-F19` a `PISM2-F60` do banco são esses descritores. Resumo em `fisica.md` (12/10/2026).
- Trilha no sistema: `quarks-gestao/editais.json` (`pism2` › `Física`, 25 itens, `pism2-fis-01` a `-25`; semente lida na branch `claude/nifty-hawking-xye2xh`).
- AE: `apostilas/ae/pism2/fisica/ordem.md` (26/10/2026) e as 22 unidades (linha `Teoria:`, "Dicas da teoria", "Aulas previstas").
- Apostila do curso: `apostilas/pism2/fisica/cap06-termologia.md`, `cap07-optica.md`, `cap08-ondulatoria.md` (teoria refeita em 08/11/2026: 140 blocos), `plano.md` e `CORRECOES-APOSTILA-PORTAL.md` (16/11/2026). **Fluidos:** `apostilas/pism1/fisica/cap06-hidrostatica-e-hidrodinamica.md`, 6.1 a 6.5 (14 blocos). **Não existe** `cap05-estatica-e-hidrostatica.md` com 5.3 a 5.7: esse nome, citado no brief, no `plano.md` do PISM II e no `ordem.md` do AE, é de antes de 08/11/2026 (item 3, falha 1).
- Slides: `quarks-aulas/planejamento/cronograma.json` (`pism2/fisica`: 5 capítulos, **40 partes**, nenhuma pronta, nenhum bloco; não há pasta `aulas/fisica/pism2/`), `build.py` (`lugar_no_plano`), `CLAUDE.md` do `quarks-aulas`; Física do PISM I pronta (`aulas/fisica/pism1/`, 60 partes e 11 blocos) e Física do IF (`aulas/fisica/if/`).
- Provas: os 11 arquivos `questoes/oficiais/pism2/<ano>/dia2-fisica.md` (73 questões do Módulo II e 4 do Módulo I) e as do Módulo II na prova do PISM III (`questoes/oficiais/pism3/`); `apostilas/raio-x-provas.md`, seção "PISM II · Física". Os números de oficiais por subcapítulo batem com `estudo-questoes.md` desta pasta (feito em paralelo): **99 oficiais do Módulo II** (73 da prova do PISM II e 26 da do PISM III).

---

## 1. Programa do Módulo II, item por item

Tópicos estruturantes, na ordem do PDF: *Oscilações* (pág. 75, [19] a [29]), *Temperatura e calor* (76, [30] a [38]), *Termodinâmica* (77, [39] a [44]), *Ótica* (78, [45] a [53]) e *Fluidos* (79, [54] a [60]). Abaixo eles vêm na ordem do AE e do cronograma (Fluidos primeiro).

"Caiu" = vezes que o descritor é citado nas oficiais: prova do PISM II + Módulo II na prova do PISM III (uma questão pode citar mais de um). "Cron." = número da parte no `cronograma.json` de hoje (1 a 40). Apostila: subcapítulo › bloco `Teoria:`.

### 1.1 Fluidos (objetos: densidade, pressão, Pascal, Arquimedes, Stevin, vazão, equação da continuidade)

| Descritor | Texto (resumo) | Caiu | Trilha | AE | Apostila (PISM I, cap. 6) | Cron. | Situação |
|---|---|--:|---|---|---|---|---|
| [54] | densidade, volume e massa específica | 14 + 0 | fis-16 | densidade-e-pressao | 6.1 › Densidade e massa específica | 1 | ok; o descritor mais citado da prova |
| [55] | conceito de pressão | 4 + 0 | fis-16 | densidade-e-pressao | 6.1 › Pressão | 2 | ok |
| [56] | pressão atmosférica | 1 + 0 | fis-16 | densidade-e-pressao | 6.1 › Pressão atmosférica; 6.2 › Barômetro e manômetro | 2, 4 | ok |
| [57] | variação da pressão num líquido | 8 + 0 | fis-17 | teorema-de-stevin | 6.2 › Teorema de Stevin, Vasos comunicantes, Barômetro e manômetro | 3, 4 | ok no conteúdo; tópicos com nome antigo ("Pressão hidrostática", "Manômetros e barômetros") |
| [58] | Princípio de Pascal | 2 + 0 | fis-18 | principio-de-pascal | 6.3 › Transmissão da pressão, Elevador hidráulico | 5 | ok; "Prensa hidráulica" é o nome antigo |
| [59] | empuxo e Arquimedes | 9 + 0 | fis-19 | empuxo | 6.4 › Princípio de Arquimedes, Peso aparente, Flutuação | 6, 7 | ok; 4 discursivas |
| [60] | vazão e equação da continuidade | 5 + 0 | fis-20 | hidrodinamica | 6.5 › Vazão, Equação da continuidade (+ **Efeito Bernoulli**, fora do descritor) | 8 | ok; Bernoulli não tem parte nem descritor |

### 1.2 Temperatura e calor

| Descritor | Texto (resumo) | Caiu | Trilha | AE | Apostila (cap. 6) | Cron. | Situação |
|---|---|--:|---|---|---|---|---|
| [30] | calor como troca de energia e outras formas de energia | 1 + 0 | fis-03 | termometria, calorimetria | 6.1 › Temperatura e calor; 6.3 › **Calor e energia mecânica** | 9 | lacuna: "Calor e energia mecânica" sem parte |
| [31] | temperatura e escalas termométricas | 7 + 0 | fis-01 | termometria | 6.1 (8 blocos) | 9, 10 | **lacuna:** Termômetros, Escala Kelvin e zero absoluto e **Função termométrica e escalas arbitrárias** sem parte; a discursiva FIS-0353 (2023, escala X por gráfico) é exatamente este último bloco |
| [32] | trocas de calor, capacidade térmica, calor específico, sensível e latente | 8 + 0 | fis-03, fis-04 | calorimetria, mudancas-de-fase | 6.3 (7 blocos); 6.4 › Calor latente | 13–15 | ok no conteúdo; tópicos com nome antigo |
| [33] | mudanças de fase | 7 + 0 | fis-04 | mudancas-de-fase | 6.1 › Estados de agregação; 6.4 › Estados físicos e mudanças de fase, Calor latente, Superfusão, Evaporação e umidade do ar | 15 | lacuna: 4 blocos sem parte |
| [34] | problemas de trocas de calor com gráficos | 6 + 0 | fis-03, fis-04 | calorimetria, mudancas-de-fase | 6.3 › Trocas de calor, Calorímetro; 6.4 › Curvas de aquecimento e de resfriamento, Trocas de calor com mudança de fase | 14–16 | ok |
| [35] | condução (quali e quanti); convecção e irradiação (quali) | 4 + 1 | fis-05 | propagacao-do-calor | 6.5 › Fluxo de calor e os três processos, Condução térmica, Lei de Fourier, Convecção térmica, Irradiação térmica | 17, 18 | ok; a irradiação traz a lei da quarta potência (além do "qualitativo") |
| [36] | aplicações da transmissão de calor | 4 + 1 | fis-05 | propagacao-do-calor | 6.5 › Condução no dia a dia, Irradiação no dia a dia | — | **lacuna:** os dois blocos "no dia a dia" sem parte (FIS-0348 e FIS-0299 são desse tipo) |
| [37] | dilatação de sólidos e líquidos | 6 + 0 | fis-02 | dilatacao-termica | 6.2 (8 blocos) | 11, 12 | lacuna: Por que os corpos dilatam, Gráficos da dilatação linear e Dilatação no dia a dia sem parte |
| [38] | diagramas de fases da água e de outras substâncias (quali) | 0 | fis-04 | mudancas-de-fase | 6.4 › Diagrama de fases, Pressão e temperatura de ebulição, Ponto crítico, Curva de fusão: água × gás carbônico | 16 | lacuna: "de outras substâncias" (curva do CO₂), ponto crítico e ebulição × pressão sem parte |

### 1.3 Termodinâmica (no AE e no cronograma: "Gases e termodinâmica")

| Descritor | Texto (resumo) | Caiu | Trilha | AE | Apostila (cap. 6) | Cron. | Situação |
|---|---|--:|---|---|---|---|---|
| [39] | sistemas térmicos e variáveis termodinâmicas | 11 + 0 | fis-06 | estudo-dos-gases | 6.6 (7 blocos, com mol e teoria cinética) | 19 | **subdimensionado:** 3 122 palavras numa parte; Mol e massa molar e Teoria cinética sem parte |
| [40] | leis da termodinâmica | 8 + 0 | fis-07 | termodinamica | 6.7 › Trabalho de um gás, Trabalho no gráfico p × V, Energia interna, Primeira lei, Transformações gasosas e a primeira lei, Segunda lei | 20, 21 | "Energia interna" (objeto do programa) sem tópico |
| [41] | diagramas de ciclos | 5 + 0 | fis-07 | termodinamica | 6.7 › Transformações cíclicas | 20 | sem tópico próprio (só dentro de "Transformações e gráficos p × V") |
| [42] | máquinas térmicas e frigoríficas | 4 + 0 | fis-08 | termodinamica | 6.7 › Máquinas térmicas, Máquinas frigoríficas | 21 | ok |
| [43] | uso na indústria e no cotidiano | 1 + 0 | fis-08 | termodinamica | 6.7 (motor, usina, locomotiva, geladeira, ar-condicionado) | 21 | ok |
| [44] | ciclo de Carnot e rendimento | 1 + 0 | fis-08 | termodinamica | 6.7 › Ciclo de Carnot | 21 | ok |

Termodinâmica é o subcapítulo mais cobrado da prova do PISM II (10 oficiais, 6 discursivas) e o cronograma lhe dá 2 partes para 6 054 palavras e 14 exemplos.

### 1.4 Ótica

| Descritor | Texto (resumo) | Caiu | Trilha | AE | Apostila (cap. 7) | Cron. | Situação |
|---|---|--:|---|---|---|---|---|
| [45] | luz e propriedades físicas | 0 + 1 | fis-09 | principios-da-optica | 7.1 › Luz, raios e fontes de luz, Meios e fenômenos ópticos | 22 | ok (nome antigo "Fontes de luz e meios") |
| [46] | cores ligadas a comprimento de onda e frequência | 0 + 2 | fis-10 | cor | 7.5 › **Luz branca e espectro visível**, Cor dos corpos, Cores primárias, Filtros; 8.2 › Espectro eletromagnético | 24 | **lacuna:** o bloco que é o próprio descritor (Luz branca e espectro visível), Cores primárias e Filtros sem parte |
| [47] | princípios e eclipses | 2 + 0 | fis-09 | principios-da-optica | 7.1 › Princípios da propagação, Sombra e penumbra, Eclipses, Câmara escura (+ Ângulo visual) | 22, 23 | ok; Ângulo visual sem parte |
| [48] | espelhos planos e esféricos | 6 + 0 | fis-11, fis-12 | espelhos-planos, espelhos-esfericos | 7.2 (7 blocos); 7.3 (7 blocos, 15 figuras) | 25–28 | lacuna: **Leis da reflexão**, Imagem de um objeto extenso, Referencial de Gauss e Problemas com espelhos esféricos sem parte |
| [49] | refração | 6 + 1 | fis-13 | refracao | 7.4 › Índice, Lei de Snell, Dioptro plano, Lâmina de faces paralelas, Refração na atmosfera | 29, 30 | lacuna: Refração na atmosfera (miragem) |
| [50] | prismas (quali) | 0 | fis-13 | refracao | 7.4 › Prismas (com $A = r_1 + r_2$ e o desvio $\delta$: além do "qualitativo") | 30 | ok; excesso de profundidade |
| [51] | reflexão total, dispersão, arco-íris | 5 + 1 | fis-13 | refracao, cor | 7.4 › Reflexão total e ângulo limite; 7.5 › Dispersão da luz, Arco-íris | 29, 24 | lacuna: Arco-íris sem parte; reflexão total é o tema que mais cai em Ótica (2016, 2018, 2019, 2024, 2026) |
| [52] | lentes esféricas delgadas e imagens | 4 + 0 | fis-14 | lentes | 7.6 (5 blocos) | 31, 32 | **lacuna:** a Equação de Gauss das lentes não é tópico de nenhuma parte; Focos e Construção de imagens com nome antigo |
| [53] | instrumentos ópticos (quali) | 4 + 0 | fis-15 (sub "Visão humana") | visao-humana | **7.7 Instrumentos ópticos** (4 blocos, com contas) e 7.8 Visão humana (4) | 33, 34 | **subdimensionado:** o subcapítulo 7.7 inteiro (2 914 palavras, 12 figuras) virou um tópico de uma parte de Visão humana; Acomodação visual sem parte |

### 1.5 Oscilações

| Descritor | Texto (resumo) | Caiu | Trilha | AE | Apostila (cap. 8) | Cron. | Situação |
|---|---|--:|---|---|---|---|---|
| [19] | movimentos periódicos e grandezas | 0 + 7 | fis-21 | movimento-harmonico-simples | 8.1 › Movimentos periódicos, O que é o MHS | 35 | lacuna: os dois blocos de abertura sem parte |
| [20] | grandezas do MHS com cálculos | 0 + 9 | fis-21 | movimento-harmonico-simples | 8.1 › Sistema massa-mola, Energia, Funções horárias, Velocidade e aceleração, Gráficos, Pêndulo simples | 35, 36 | **lacuna:** Funções horárias, Velocidade e aceleração e Gráficos do MHS sem parte (FIS-0476, 2018, é de função horária); 8 oficiais de MHS na prova do PISM III |
| [21] | tipos de ondas e natureza | 1 + 0 | fis-22 | ondas | 8.2 › Conceito e classificação; Espectro eletromagnético | 37, 38 | ok |
| [22] | propagação: velocidade, período, frequência, amplitude | 0 + 12 | fis-22 | ondas | 8.2 › Propagação de um pulso numa corda, Ondas periódicas, Função de onda e fase | 37 | lacuna: Propagação do pulso numa corda (objeto "ondas harmônicas numa corda") e Função de onda sem parte |
| [23] | reflexão e refração de ondas | 1 + 1 | fis-23 | ondas | 8.2 › Reflexão e refração de pulsos, Huygens, Reflexão de ondas, Refração de ondas | 37 | ok no conteúdo (nomes antigos) |
| [24] | difração, interferência e polarização (quali) | 1 + 1 | fis-23 | ondas | 8.2 › Difração, **Polarização**, Superposição, Ondas estacionárias, Interferência em duas dimensões, Interferência da luz | 37, 38 | **lacuna:** Polarização sem parte; Interferência em duas dimensões tem conta de diferença de caminho (além do quali) |
| [25] | ressonância | 0 | fis-23 | acustica | 8.3 › Ressonância | 40 | ok |
| [26] | som, eco, reverberação, batimento, sonar, ultrassom | 2 + 1 | fis-24 | acustica | 8.3 › O som e sua propagação, Velocidade do som, **Reflexão do som: eco, reverberação e sonar**, **Refração, difração e interferência do som** (batimento) | — | **lacuna grave:** nenhuma parte; as duas oficiais de Oscilações da prova do PISM II (FIS-0298, 2025, e FIS-0282, 2026) são deste descritor |
| [27] | nível sonoro e qualidades fisiológicas | 1 + 1 | fis-24 | acustica | 8.3 › Qualidades do som, Intensidade sonora e decibel | 39 | ok |
| [28] | efeito Doppler | 0 + 5 | fis-25 | acustica | 8.3 › Efeito Doppler | 39 | ok; 5 oficiais na prova do PISM III |
| [29] | instrumentos de sopro, percussão e corda | 0 + 5 | fis-25 | acustica | 8.3 › Cordas vibrantes, Tubos sonoros, Instrumentos musicais | 40 | lacuna: Instrumentos musicais (percussão) sem parte |

**Atenção ao raio-x:** a seção "PISM II · Física" de `raio-x-provas.md` olha só a prova do PISM II e diz que F20, F22, F28 e F29 "nunca" caíram. Somando o Módulo II que a UFJF pôs na prova do PISM III (decisão de 18/10/2026: cada questão vale pelo módulo do edital atual), eles caíram 9, 12, 5 e 5 vezes. Oscilações e ondas não é capítulo "fraco": tem 26 oficiais.

### 1.6 O que a apostila tem fora do programa do Módulo II

Blocos inteiros sem descritor:
- **Efeito Bernoulli** (6.5; 465 palavras, 0 exemplos): [60] pede só vazão e continuidade. Nenhuma oficial.
- **Calores molares e relação de Mayer** (6.7; 418 palavras, 1 exemplo): fora de [39] a [44] (o próprio `plano.md` diz "dá para cortar"). Nenhuma oficial.
- **Degradação da energia e entropia** (6.7; 698 palavras, 1 exemplo): fora dos descritores, mas a FIS-0320 (2024, segunda lei) tem duas alternativas sobre entropia e transformação reversível. Serve à prova.

Dentro de itens do programa, mas além do que o texto pede (a regra "conteúdo completo" manda manter, como a 3ª lei de Kepler no PISM I):
- Teoria cinética dos gases (6.6; 838 palavras): liga-se ao objeto "energia interna de um gás ideal", sem descritor próprio.
- Superfusão (264) e Evaporação e umidade do ar (402), em [33]; Estados de agregação (6.1) e Mol e massa molar (6.6) são apoio.
- Ângulo visual (7.1; 500): base dos instrumentos, sem descritor.
- Lei da quarta potência na irradiação, quando [35] pede irradiação "qualitativamente".
- Prismas com $A = r_1 + r_2$, desvio e desvio mínimo, quando [50] pede "qualitativamente"; lâmina com a fórmula do desvio lateral.
- Instrumentos ópticos com contas (Gauss em duas etapas, aumento do microscópio, $G = f_{ob}/f_{oc}$, vergências somadas), quando [53] pede "qualitativamente" (a FIS-0297, 2025, é qualitativa).
- Função de onda e fase (8.2; 415) e Interferência em duas dimensões com diferença de caminho, em [22] e [24].
- Equação dos fabricantes só num `saiba` e Young só qualitativo (decisões do `plano.md`): ok.

**MHS e Visão humana estão no programa** ([19], [20] e [53], com o olho entre os instrumentos na trilha `fis-15`) e caem: MHS 8 vezes (prova do PISM III), Visão humana 4.

Também na pasta das oficiais do PISM II, mas fora do Módulo II: FIS-0469 (anulada) e FIS-0471 (movimento circular) e FIS-0443 e FIS-0356 (momento angular). Já estão fora dos slides do PISM I por decisão de 05/12/2026; ficam fora também aqui.

### 1.7 Item do programa sem teoria
**Nenhum.** Os 42 descritores têm teoria na apostila (cap. 6 do PISM I e caps. 6 a 8 do PISM II) e unidade no AE. Conferidos os pontos finos: polarização (19 menções), batimento (19), sonar (5), ultrassom (6), reverberação, percussão e sopro, máquinas na indústria (usina, locomotiva), pressão atmosférica, eclipses, arco-íris. As lacunas são **só do cronograma** (item 2.3).

### 1.8 Os slides de Estática do PISM I já cobrem hidrostática?
**Não.** O capítulo Estática do PISM I (6 partes prontas: `ponto-material-1/2`, `corpo-extenso-1` a `4`, e o bloco `estatica-pism`, com 3 oficiais de corpo extenso) não tem nada de fluidos. Procurei pressão, densidade, Stevin, Pascal, Arquimedes, empuxo, prensa e vazão nos 71 arquivos de `aulas/fisica/pism1/`: só aparecem de passagem (uma Modelo de conversão com vazão em `grandezas-1`, uma oficial de potência com a vazão de um rio em `energia-pism-1`, "densidade do ar" em `atrito-2`, a frase de Arquimedes sobre a alavanca em `corpo-extenso-2`). O estudo do PISM I já tinha decidido "correto não fazer slides no PISM I". **Não há duplicação nem buraco: Fluidos inteiro fica para o PISM II** (9 partes, item 2.5), com a teoria do cap. 6 do PISM I.

---

## 2. AE × cronograma × apostila do curso

### 2.1 Capítulos

| PDF (ordem) | AE (ordem) | cronograma.json | Apostila | Trilha (`editais.json`, ordem) | Banco (oficiais) |
|---|---|---|---|---|---|
| Oscilações (1º) | Oscilações e ondas (5º) | 5 Oscilações e ondas | cap. 8 Ondulatória | Ondulatória (16–20) | Ondulatória |
| Temperatura e calor (2º) | Temperatura e calor (2º) | 2 Temperatura e calor | cap. 6 Termologia, 6.1–6.5 | Termologia (1–5) | Termologia |
| Termodinâmica (3º) | Gases e termodinâmica (3º) | 3 Gases e termodinâmica | cap. 6 Termologia, 6.6–6.7 | Termologia (6–8) | Termologia |
| Ótica (4º) | Ótica (4º) | 4 Ótica | cap. 7 Óptica | Óptica (9–15) | Óptica |
| Fluidos (5º) | Fluidos (1º) | 1 Fluidos | **PISM I**, cap. 6 Hidrostática e Hidrodinâmica | Estática e hidrostática (21–25) | Hidrostática e Hidrodinâmica |

- **A ordem dos capítulos é a do AE** (dono, 26/10/2026), e o cronograma já a segue. O `ordem.md` diz que ela "segue o edital", mas no PDF Fluidos é o último tópico e Oscilações o primeiro; a trilha também põe Fluidos no fim. Não é erro de conteúdo: é a escolha do dono (Fluidos continua a Mecânica do 1º ano). Fica registrado só porque o texto do `ordem.md` engana.
- Os nomes dos capítulos do AE e do cronograma servem para a capa e para o bloco do PISM (`lugar_no_plano` compara o `assunto` do arquivo com o `t` do capítulo). "Ótica" (PDF, AE, cronograma) × "Óptica" (apostila, banco): manter "Ótica" nos slides, como o cronograma.

### 2.2 Ordem dos subcapítulos
- **Fluidos, Temperatura e calor, Gases e termodinâmica:** AE, cronograma, apostila e trilha têm a mesma ordem.
- **Oscilações e ondas:** MHS → Ondas → Acústica no AE, no cronograma, na apostila e na trilha (o dono mudou a apostila para essa ordem em 08/11/2026, "ordem do edital").
- **Ótica: AE e apostila divergem.**
  - AE (26/10) e cronograma: Princípios → **Cor** → Espelhos planos → Espelhos esféricos → Refração → Lentes → Visão humana (com "Instrumentos ópticos" como tópico dentro de Visão humana).
  - Apostila (08/11, decisão do dono): Princípios → Espelhos planos → Espelhos esféricos → Refração → **Cor** ("depois da Refração, por causa da dispersão") → Lentes → **Instrumentos ópticos** (subcapítulo novo) → Visão humana.
  - O AE é anterior à teoria nova e não tem unidade para Instrumentos ópticos; a pendência aberta de 08/11/2026 ("Slides e apostila da Física do PISM II", `pendencias.md`) já pede conferir a ordem do AE. **Proposta:** seguir a apostila (a decisão do dono é mais nova e Cor usa a refração em Dispersão e Arco-íris) e acertar o AE depois (decisão 2). A outra saída fiel ao PDF ([46] cores logo depois de [45], [51] dispersão e arco-íris depois de [49]) dividiria Cor em dois lugares; não recomendo.

### 2.3 Blocos da apostila que não entram em nenhuma parte do cronograma

O `cronograma.json` foi montado com a lista de blocos de 12/10/2026 (a do `plano.md`), antes da teoria refeita em 08/11/2026: dos 80 tópicos (`top`), **25 não têm bloco com esse nome** e, dos **154 blocos** de hoje, **53 não entram em parte nenhuma** (outros ~45 entram com nome antigo). Legenda: ✗ sem parte; os demais entram, às vezes com outro nome.

- **6.5 Hidrodinâmica:** ✗ Efeito Bernoulli (fora do programa).
- **6.1 Termometria:** ✗ Estados de agregação da matéria, ✗ Termômetros, ✗ Escala Kelvin e zero absoluto, ✗ Função termométrica e escalas arbitrárias. ("Temperatura e calor" e "Equilíbrio térmico" estão no tópico antigo "Temperatura e equilíbrio térmico".)
- **6.2 Dilatação:** ✗ Por que os corpos dilatam, ✗ Gráficos da dilatação linear, ✗ Dilatação no dia a dia.
- **6.3 Calorimetria:** ✗ Calor e energia mecânica. (Os blocos de calor sensível, equação fundamental, calor específico e capacidade térmica estão nos tópicos antigos "Calor sensível" e "Capacidade térmica e calor específico".)
- **6.4 Mudanças de fase:** ✗ Estados físicos e mudanças de fase, ✗ Superfusão, ✗ Evaporação e umidade do ar, ✗ Pressão e temperatura de ebulição, ✗ Ponto crítico: vapor e gás, ✗ Curva de fusão: água × gás carbônico.
- **6.5 Propagação do calor:** ✗ Fluxo de calor e os três processos, ✗ Condução no dia a dia, ✗ Irradiação no dia a dia.
- **6.6 Estudo dos gases:** ✗ Mol e massa molar, ✗ Teoria cinética dos gases.
- **6.7 Termodinâmica:** ✗ Energia interna, ✗ Calores molares e relação de Mayer, ✗ Transformações cíclicas, ✗ Degradação da energia e entropia.
- **7.1 Princípios:** ✗ Ângulo visual.
- **7.2 Espelhos planos:** ✗ Leis da reflexão, ✗ Imagem de um objeto extenso.
- **7.3 Espelhos esféricos:** ✗ Referencial de Gauss, ✗ Problemas com espelhos esféricos.
- **7.4 Refração:** ✗ Refração na atmosfera.
- **7.5 Cor:** ✗ Luz branca e espectro visível, ✗ Cores primárias da luz, ✗ Filtros de luz, ✗ Arco-íris.
- **7.6 Lentes:** ✗ Focos e raios notáveis, ✗ Equação de Gauss e aumento.
- **7.7 Instrumentos ópticos:** os 4 blocos (Associação de lentes, Instrumentos de projeção, Instrumentos de observação, Lunetas e telescópios) cabem num tópico só, "Instrumentos ópticos", da parte 34.
- **7.8 Visão humana:** ✗ Acomodação visual.
- **8.1 MHS:** ✗ Movimentos periódicos, ✗ O que é o movimento harmônico simples, ✗ Funções horárias do MHS, ✗ Velocidade e aceleração no MHS, ✗ Gráficos do MHS.
- **8.2 Ondas:** ✗ Propagação de um pulso numa corda, ✗ Função de onda e fase, ✗ Frente de onda e princípio de Huygens, ✗ Polarização, ✗ Interferência em duas dimensões, ✗ Interferência da luz.
- **8.3 Acústica:** ✗ O som e sua propagação, ✗ Velocidade do som, ✗ Reflexão do som: eco, reverberação e sonar, ✗ Refração, difração e interferência do som, ✗ Instrumentos musicais.

Sem lacuna: 6.1 Densidade e pressão, 6.2 Stevin, 6.3 Pascal e 6.4 Empuxo (só nomes antigos: "Pressão hidrostática" = Teorema de Stevin; "Manômetros e barômetros" = Barômetro e manômetro; "Prensa hidráulica" = Elevador hidráulico).

**Partes do cronograma sem bloco na apostila:** nenhuma. Todo tópico antigo tem um ou mais blocos novos que o cobrem.

**O cronograma atual está coerente com a apostila?** Não: além das lacunas, as partes estão muito acima da régua (item 2.4). Em palavras da apostila por parte: Acústica 3 127, Estudo dos gases 3 122, Termodinâmica 3 027, Ondas 3 006, Cor 2 808, Visão humana com Instrumentos 2 569, Mudanças de fase 2 305, MHS 2 259, Refração 2 065. A régua do PISM I é ~1 040.

### 2.4 Tamanho de cada subcapítulo e partes necessárias

**Medida:** palavras de cada bloco `Teoria:` (texto inteiro, com fórmulas e caixas; sem as linhas `[IMAGEM]`), exemplos = caixas `::: exemplo`, figuras = `[IMAGEM]`. Total: **76 713 palavras, 146 exemplos, 170 figuras, 154 blocos**.

**Régua (mesmo método aplicado à Física do PISM I pronta):** a apostila do PISM I (caps. 1 a 5) tem 60 110 palavras e 114 exemplos em 58 partes tiradas dela (as 60 de hoje menos "Diagrama de corpo livre" e "Aplicações das leis de Newton"): **~1 040 palavras e 2 exemplos por parte**, no máximo ~1 300; as partes prontas têm de 12 a 20 telas (média 16) com 2 ou 3 questões. A densidade por exemplo é a mesma no PISM II (~525 palavras por exemplo nos dois). Regra usada: cortar sempre entre blocos, na ordem da apostila, com o menor número de partes em que **nenhuma passa de ~1 400 palavras nem de 3 exemplos** (4 quando são contas curtas), e equilibrando o tamanho.

| Subcap. | Palavras | Exemplos | Figuras | Blocos | Oficiais (II + III) | Partes no cronograma | Partes propostas |
|---|--:|--:|--:|--:|--:|--:|--:|
| 6.1 Densidade e pressão (PISM I) | 1 520 | 4 | 0 | 3 | 1 | 2 | 2 |
| 6.2 Teorema de Stevin (PISM I) | 1 925 | 5 | 6 | 3 | 5 | 2 | 2 |
| 6.3 Princípio de Pascal (PISM I) | 911 | 2 | 1 | 2 | 2 | 1 | 1 |
| 6.4 Empuxo (PISM I) | 1 540 | 4 | 3 | 3 | 9 | 2 | 2 |
| 6.5 Hidrodinâmica (PISM I) | 1 488 | 4 | 2 | 3 | 5 | 1 | 2 (1 sem Bernoulli) |
| 6.1 Termometria | 3 271 | 5 | 6 | 8 | 4 | 2 | 3 |
| 6.2 Dilatação térmica | 3 179 | 6 | 8 | 8 | 5 | 2 | 3 |
| 6.3 Calorimetria | 3 457 | 7 | 3 | 7 | 4 | 2 | 3 |
| 6.4 Mudanças de fase | 4 609 | 6 | 9 | 10 | 3 | 2 | 4 |
| 6.5 Propagação do calor | 3 290 | 3 | 6 | 7 | 4 | 2 | 3 |
| 6.6 Estudo dos gases | 3 122 | 6 | 3 | 7 | 4 (1 anulada) | 1 | 3 |
| 6.7 Termodinâmica | 6 054 | 14 | 11 | 12 | 10 | 2 | 6 |
| 7.1 Princípios da óptica geométrica | 3 495 | 6 | 8 | 7 | 0 | 2 | 3 |
| 7.2 Espelhos planos | 3 647 | 6 | 11 | 7 | 2 | 2 | 3 |
| 7.3 Espelhos esféricos | 3 610 | 4 | 15 | 7 | 4 | 2 | 4 |
| 7.4 Refração | 4 129 | 7 | 8 | 7 | 7 | 2 | 4 |
| 7.5 Cor | 2 808 | 6 | 7 | 6 | 0 | 1 | 3 |
| 7.6 Lentes | 2 740 | 4 | 9 | 5 | 0 | 2 | 3 |
| 7.7 Instrumentos ópticos | 2 914 | 7 | 12 | 4 | 1 | (tópico da parte 34) | 3 |
| 7.8 Visão humana | 2 223 | 4 | 6 | 4 | 3 | 2 | 2 |
| 8.1 Movimento harmônico simples | 4 517 | 13 | 10 | 8 | 8 | 2 | 5 |
| 8.2 Ondas | 6 011 | 8 | 15 | 15 | 9 | 2 | 5 |
| 8.3 Acústica | 6 253 | 15 | 11 | 11 | 9 | 2 | 6 |
| **Total** | **76 713** | **146** | **170** | **154** | **99** | **40** | **75** |

Medida bloco a bloco (palavras / exemplos / figuras):
- **6.1 Densidade e pressão** Densidade e massa específica 619/2/0 · Pressão 425/1/0 · Pressão atmosférica 476/1/0
- **6.2 Stevin** Teorema de Stevin 712/2/3 · Vasos comunicantes 464/1/2 · Barômetro e manômetro 749/2/1
- **6.3 Pascal** Transmissão da pressão 323/0/0 · Elevador hidráulico 588/2/1
- **6.4 Empuxo** Princípio de Arquimedes 450/1/2 · Peso aparente 364/2/0 · Flutuação 726/1/1
- **6.5 Hidrodinâmica** Vazão 535/2/0 · Equação da continuidade 488/2/1 · Efeito Bernoulli 465/0/1
- **6.1 Termometria** Temperatura e calor 450/0/1 · Equilíbrio térmico 289/0/0 · Estados de agregação da matéria 245/0/1 · Termômetros 407/0/0 · Escalas termométricas 351/0/1 · Conversão entre escalas 541/2/0 · Escala Kelvin e zero absoluto 436/1/1 · Função termométrica e escalas arbitrárias 552/2/2
- **6.2 Dilatação** Por que os corpos dilatam 235/0/1 · Dilatação linear 602/2/0 · Gráficos da dilatação linear 256/1/1 · Dilatação no dia a dia 316/0/1 · Dilatação superficial 388/1/2 · Dilatação volumétrica 320/1/0 · Dilatação dos líquidos 561/1/1 · Dilatação anômala da água 501/0/2
- **6.3 Calorimetria** Calor sensível e calor latente 372/0/0 · A equação fundamental da Calorimetria 514/1/0 · Calor específico 392/1/0 · Capacidade térmica 499/1/1 · Calor e energia mecânica 459/1/1 · Trocas de calor 583/2/0 · Calorímetro 638/1/1
- **6.4 Mudanças de fase** Estados físicos e mudanças de fase 433/0/1 · Calor latente 534/1/0 · Curvas de aquecimento e de resfriamento 635/2/3 · Superfusão 264/0/1 · Trocas de calor com mudança de fase 485/2/0 · Evaporação e umidade do ar 402/0/0 · Diagrama de fases 372/0/1 · Pressão e temperatura de ebulição 335/0/1 · Ponto crítico: vapor e gás 338/0/0 · Curva de fusão: água × gás carbônico 811/1/2
- **6.5 Propagação** Fluxo de calor e os três processos 293/0/0 · Condução térmica 373/0/0 · Lei de Fourier 655/2/2 · Condução no dia a dia 327/0/0 · Convecção térmica 410/0/2 · Irradiação térmica 598/1/1 · Irradiação no dia a dia 634/0/1
- **6.6 Gases** Gás ideal e variáveis de estado 414/0/0 · Transformação isotérmica 238/1/1 · Transformações isobárica e isocórica 498/1/1 · Mol e massa molar 265/0/0 · Equação de Clapeyron 552/2/0 · Lei geral dos gases 317/1/0 · Teoria cinética dos gases 838/1/1
- **6.7 Termodinâmica** Trabalho de um gás 539/1/1 · Trabalho no gráfico p × V 363/1/2 · Energia interna 462/1/0 · Primeira lei da termodinâmica 423/1/0 · Transformações gasosas e a primeira lei 648/2/1 · Calores molares e relação de Mayer 418/1/1 · Transformações cíclicas 437/1/2 · Segunda lei da termodinâmica 322/0/0 · Máquinas térmicas 594/2/1 · Máquinas frigoríficas 436/1/1 · Ciclo de Carnot 714/2/1 · Degradação da energia e entropia 698/1/1
- **7.1 Princípios** Luz, raios e fontes de luz 741/1/1 · Meios e fenômenos ópticos 377/0/1 · Princípios da propagação 313/0/0 · Sombra e penumbra 508/2/2 · Eclipses 483/0/2 · Câmara escura 573/2/1 · Ângulo visual 500/1/1
- **7.2 Espelhos planos** Leis da reflexão 445/1/1 · Formação de imagens 453/0/2 · Imagem de um objeto extenso 447/0/1 · Campo visual 703/2/3 · Translação de espelhos 467/1/1 · Rotação de espelhos 375/1/1 · Associação de espelhos 757/1/2
- **7.3 Espelhos esféricos** Elementos dos espelhos esféricos 463/0/2 · Foco e raios notáveis 488/0/4 · Imagens no espelho côncavo 478/0/5 · Imagens no espelho convexo 474/0/1 · Referencial de Gauss 253/0/1 · Equação de Gauss e aumento 676/2/2 · Problemas com espelhos esféricos 778/2/0
- **7.4 Refração** Índice de refração 645/1/0 · Lei de Snell 596/2/1 · Reflexão total e ângulo limite 641/1/2 · Dioptro plano 562/1/1 · Lâmina de faces paralelas 429/1/1 · Prismas 654/1/2 · Refração na atmosfera 602/0/1
- **7.5 Cor** Luz branca e espectro visível 565/1/1 · Cor dos corpos 411/1/1 · Cores primárias da luz 319/1/1 · Filtros de luz 332/1/1 · Dispersão da luz 511/1/1 · Arco-íris 670/1/2
- **7.6 Lentes** Lentes convergentes e divergentes 523/0/2 · Focos e raios notáveis 513/0/3 · Construção de imagens 441/0/1 · Equação de Gauss e aumento 776/3/2 · Vergência 487/1/1
- **7.7 Instrumentos ópticos** Associação de lentes 696/2/3 · Instrumentos de projeção 725/2/2 · Instrumentos de observação 634/2/3 · Lunetas e telescópios 859/1/4
- **7.8 Visão humana** Olho humano 364/0/2 · Acomodação visual 473/1/1 · Miopia e hipermetropia 596/2/2 · Presbiopia e astigmatismo 790/1/1
- **8.1 MHS** Movimentos periódicos 372/1/0 · O que é o movimento harmônico simples 427/0/2 · Sistema massa-mola 841/3/1 · Energia no MHS 573/2/1 · Funções horárias do MHS 579/2/2 · Velocidade e aceleração no MHS 508/2/1 · Gráficos do MHS 414/1/2 · Pêndulo simples 803/2/1
- **8.2 Ondas** Conceito e classificação das ondas 460/0/1 · Propagação de um pulso numa corda 399/1/0 · Reflexão e refração de pulsos 357/0/2 · Ondas periódicas 505/1/1 · Função de onda e fase 415/1/1 · Frente de onda e princípio de Huygens 271/0/1 · Reflexão de ondas 219/0/1 · Refração de ondas 479/1/1 · Difração 305/0/1 · Polarização 333/0/1 · Superposição e interferência 269/0/1 · Ondas estacionárias 422/1/1 · Interferência em duas dimensões 484/1/1 · Interferência da luz 508/1/1 · Espectro eletromagnético 585/1/1
- **8.3 Acústica** O som e sua propagação 474/1/1 · Velocidade do som 596/2/0 · Qualidades do som 401/0/2 · Intensidade sonora e decibel 689/2/0 · Reflexão do som: eco, reverberação e sonar 452/1/1 · Refração, difração e interferência do som 708/2/2 · Cordas vibrantes 584/2/1 · Tubos sonoros 688/2/2 · Ressonância 366/0/1 · Instrumentos musicais 410/1/0 · Efeito Doppler 885/2/1

(O estudo do PISM I deu 7 667 palavras e 16 blocos para a hidrostática; hoje o arquivo tem 14 blocos e, por este método, 7 384 palavras. A diferença de método é de uns 5% e não muda nenhuma parte.)

### 2.5 Lista completa proposta (formato do cronograma: `sub` · `t` · `top`)

Ordem do AE nos capítulos; na Ótica, a ordem da apostila (item 2.2, decisão 2). Numeração dentro do subcapítulo. `sub` = nome da unidade do AE (o mesmo do cronograma; `instrumentos-opticos` é novo). `t` = nome do subcapítulo na apostila e no banco ("Refração" e "Lentes", não "Refração da luz" e "Lentes esféricas" do cronograma de hoje). Subcapítulo de parte única leva na capa o nome do capítulo e o do subcapítulo no h1. Entre parênteses: palavras / exemplos.

**Capítulo 1 · Fluidos (9 partes; teoria do cap. 6 do PISM I)**
1. `densidade-e-pressao` · Densidade e pressão · 1 de 2: Densidade e massa específica (619 / 2; parte curta, completada com questões: [54] é o descritor mais citado)
2. idem · 2 de 2: Pressão; Pressão atmosférica (901 / 2)
3. `teorema-de-stevin` · Teorema de Stevin · 1 de 2: Teorema de Stevin; Vasos comunicantes (1 176 / 3)
4. idem · 2 de 2: Barômetro e manômetro (749 / 2)
5. `principio-de-pascal` · Princípio de Pascal · parte única: Transmissão da pressão; Elevador hidráulico (911 / 2)
6. `empuxo` · Empuxo · 1 de 2: Princípio de Arquimedes; Peso aparente (814 / 3)
7. idem · 2 de 2: Flutuação (726 / 1; a flutuação é o tema de 6 das 9 oficiais de Empuxo)
8. `hidrodinamica` · Hidrodinâmica · 1 de 2: Vazão (535 / 2)
9. idem · 2 de 2: Equação da continuidade; Efeito Bernoulli (953 / 2). **Sem Bernoulli:** parte única "Vazão; Equação da continuidade" (1 023 / 4)
- Fluidos · Questões do PISM (22 oficiais: empuxo 9, Stevin 5, hidrodinâmica 5, Pascal 2, densidade 1; 6 discursivas)

**Capítulo 2 · Temperatura e calor (16 partes)**
10. `termometria` · Termometria · 1 de 3: Temperatura e calor; Equilíbrio térmico; Estados de agregação da matéria (984 / 0; figuras animadas da agitação fazem o papel do exemplo)
11. idem · 2 de 3: Termômetros; Escalas termométricas; Conversão entre escalas (1 299 / 2)
12. idem · 3 de 3: Escala Kelvin e zero absoluto; Função termométrica e escalas arbitrárias (988 / 3; a escala inventada lida num gráfico caiu em 2020, 2022, 2023 e 2026)
13. `dilatacao-termica` · Dilatação térmica · 1 de 3: Por que os corpos dilatam; Dilatação linear; Gráficos da dilatação linear (1 093 / 3)
14. idem · 2 de 3: Dilatação no dia a dia; Dilatação superficial; Dilatação volumétrica (1 024 / 2)
15. idem · 3 de 3: Dilatação dos líquidos; Dilatação anômala da água (1 062 / 1)
16. `calorimetria` · Calorimetria · 1 de 3: Calor sensível e calor latente; A equação fundamental da Calorimetria; Calor específico (1 278 / 2)
17. idem · 2 de 3: Capacidade térmica; Calor e energia mecânica (958 / 2)
18. idem · 3 de 3: Trocas de calor; Calorímetro (1 221 / 3)
19. `mudancas-de-fase` · Mudanças de fase · 1 de 4: Estados físicos e mudanças de fase; Calor latente (967 / 1)
20. idem · 2 de 4: Curvas de aquecimento e de resfriamento; Superfusão; Trocas de calor com mudança de fase (1 384 / 4; no limite, contas curtas)
21. idem · 3 de 4: Evaporação e umidade do ar; Diagrama de fases; Pressão e temperatura de ebulição (1 109 / 0)
22. idem · 4 de 4: Ponto crítico: vapor e gás; Curva de fusão: água × gás carbônico (1 149 / 1)
23. `propagacao-do-calor` · Propagação do calor · 1 de 3: Fluxo de calor e os três processos; Condução térmica; Lei de Fourier (1 321 / 2)
24. idem · 2 de 3: Condução no dia a dia; Convecção térmica (737 / 0)
25. idem · 3 de 3: Irradiação térmica; Irradiação no dia a dia (1 232 / 1)
- Temperatura e calor · Questões do PISM (20 oficiais: dilatação 5, termometria 4, calorimetria 4, propagação 4, mudanças 3; 4 discursivas)

**Capítulo 3 · Gases e termodinâmica (9 partes)**
26. `estudo-dos-gases` · Estudo dos gases · 1 de 3: Gás ideal e variáveis de estado; Transformação isotérmica; Transformações isobárica e isocórica (1 150 / 2)
27. idem · 2 de 3: Mol e massa molar; Equação de Clapeyron; Lei geral dos gases (1 134 / 3)
28. idem · 3 de 3: Teoria cinética dos gases (838 / 1)
29. `termodinamica` · Termodinâmica · 1 de 6: Trabalho de um gás; Trabalho no gráfico p × V (902 / 2)
30. idem · 2 de 6: Energia interna; Primeira lei da termodinâmica (885 / 2)
31. idem · 3 de 6: Transformações gasosas e a primeira lei; Calores molares e relação de Mayer (1 066 / 3)
32. idem · 4 de 6: Transformações cíclicas; Segunda lei da termodinâmica; Máquinas térmicas (1 353 / 3)
33. idem · 5 de 6: Máquinas frigoríficas; Ciclo de Carnot (1 150 / 3)
34. idem · 6 de 6: Degradação da energia e entropia (698 / 1; completada com questões de segunda lei, no estilo da FIS-0320)
- Gases e termodinâmica · Questões do PISM (13 válidas: termodinâmica 10, gases 3; 7 discursivas; FIS-0466 anulada)

**Capítulo 4 · Ótica (25 partes)**
35. `principios-da-optica` · Princípios da óptica geométrica · 1 de 3: Luz, raios e fontes de luz; Meios e fenômenos ópticos (1 118 / 1)
36. idem · 2 de 3: Princípios da propagação; Sombra e penumbra; Eclipses (1 304 / 2)
37. idem · 3 de 3: Câmara escura; Ângulo visual (1 073 / 3)
38. `espelhos-planos` · Espelhos planos · 1 de 3: Leis da reflexão; Formação de imagens; Imagem de um objeto extenso (1 345 / 1)
39. idem · 2 de 3: Campo visual; Translação de espelhos (1 170 / 3)
40. idem · 3 de 3: Rotação de espelhos; Associação de espelhos (1 132 / 2)
41. `espelhos-esfericos` · Espelhos esféricos · 1 de 4: Elementos dos espelhos esféricos; Foco e raios notáveis (951 / 0; 6 figuras de raios, animadas)
42. idem · 2 de 4: Imagens no espelho côncavo; Imagens no espelho convexo (952 / 0; 6 figuras)
43. idem · 3 de 4: Referencial de Gauss; Equação de Gauss e aumento (929 / 2)
44. idem · 4 de 4: Problemas com espelhos esféricos (778 / 2; molde das 2 discursivas de Gauss, 2020 e 2023)
45. `refracao` · Refração · 1 de 4: Índice de refração (645 / 1)
46. idem · 2 de 4: Lei de Snell; Reflexão total e ângulo limite (1 237 / 3)
47. idem · 3 de 4: Dioptro plano; Lâmina de faces paralelas (991 / 2)
48. idem · 4 de 4: Prismas; Refração na atmosfera (1 256 / 1)
49. `cor` · Cor · 1 de 3: Luz branca e espectro visível; Cor dos corpos (976 / 2)
50. idem · 2 de 3: Cores primárias da luz; Filtros de luz; Dispersão da luz (1 162 / 3)
51. idem · 3 de 3: Arco-íris (670 / 1)
52. `lentes` · Lentes · 1 de 3: Lentes convergentes e divergentes; Focos e raios notáveis (1 036 / 0)
53. idem · 2 de 3: Construção de imagens; Equação de Gauss e aumento (1 217 / 3)
54. idem · 3 de 3: Vergência (487 / 1; curta, completada com questões; prepara as lentes justapostas e os óculos)
55. `instrumentos-opticos` · Instrumentos ópticos · 1 de 3: Associação de lentes (696 / 2)
56. idem · 2 de 3: Instrumentos de projeção; Instrumentos de observação (1 359 / 4)
57. idem · 3 de 3: Lunetas e telescópios (859 / 1)
58. `visao-humana` · Visão humana · 1 de 2: Olho humano; Acomodação visual (837 / 1)
59. idem · 2 de 2: Miopia e hipermetropia; Presbiopia e astigmatismo (1 386 / 3)
- Ótica · Questões do PISM (17 a 18 oficiais: refração 7, esféricos 4, visão humana e instrumentos 4, planos 2; 4 discursivas)

**Capítulo 5 · Oscilações e ondas (16 partes)**
60. `movimento-harmonico-simples` · Movimento harmônico simples · 1 de 5: Movimentos periódicos; O que é o movimento harmônico simples (799 / 1)
61. idem · 2 de 5: Sistema massa-mola (841 / 3)
62. idem · 3 de 5: Energia no MHS; Funções horárias do MHS (1 152 / 4)
63. idem · 4 de 5: Velocidade e aceleração no MHS; Gráficos do MHS (922 / 3)
64. idem · 5 de 5: Pêndulo simples (803 / 2; 5 das 8 oficiais de MHS são de pêndulo)
65. `ondas` · Ondas · 1 de 5: Conceito e classificação das ondas; Propagação de um pulso numa corda; Reflexão e refração de pulsos (1 216 / 1)
66. idem · 2 de 5: Ondas periódicas; Função de onda e fase; Frente de onda e princípio de Huygens (1 191 / 2)
67. idem · 3 de 5: Reflexão de ondas; Refração de ondas; Difração; Polarização (1 336 / 1)
68. idem · 4 de 5: Superposição e interferência; Ondas estacionárias; Interferência em duas dimensões (1 175 / 2)
69. idem · 5 de 5: Interferência da luz; Espectro eletromagnético (1 093 / 2)
70. `acustica` · Acústica · 1 de 6: O som e sua propagação; Velocidade do som (1 070 / 3)
71. idem · 2 de 6: Qualidades do som; Intensidade sonora e decibel (1 090 / 2)
72. idem · 3 de 6: Reflexão do som: eco, reverberação e sonar; Refração, difração e interferência do som (1 160 / 3; o [26] das oficiais de 2025 e 2026)
73. idem · 4 de 6: Cordas vibrantes; Tubos sonoros (1 272 / 4)
74. idem · 5 de 6: Ressonância; Instrumentos musicais (776 / 1)
75. idem · 6 de 6: Efeito Doppler (885 / 2; 5 oficiais na prova do PISM III)
- Oscilações e ondas · Questões do PISM (26 oficiais, 24 delas da prova do PISM III)

**Total: 75 partes** (9 + 16 + 9 + 25 + 16), média de 1 023 palavras por parte (a do PISM I é ~1 040). Blocos "Questões do PISM": a lista é do `estudo-questoes.md` (**14 blocos com 84 oficiais**: Fluidos 3, Temperatura e calor 3, Gases e termodinâmica 2, Ótica 3, Oscilações e ondas 3).

### 2.6 Onde a proposta diverge do cronograma atual (40 → 75)

| Subcapítulo | Cronograma | Proposta | Motivo |
|---|--:|--:|---|
| Densidade, Stevin, Pascal, Empuxo | 2, 2, 1, 2 | iguais | mesma divisão; só os nomes dos tópicos mudam (Teorema de Stevin, Barômetro e manômetro, Elevador hidráulico) |
| Hidrodinâmica | 1 | 2 | entra o Efeito Bernoulli (fica 1 se ele sair; decisão 4) |
| Termometria | 2 | 3 | 3 271 palavras, 8 blocos; entram Termômetros, Escala Kelvin e **Função termométrica e escalas arbitrárias** (FIS-0353) |
| Dilatação térmica | 2 | 3 | 3 179 palavras; entram Por que dilatam, Gráficos e Dilatação no dia a dia |
| Calorimetria | 2 | 3 | 3 457 palavras; entra Calor e energia mecânica ([30]) |
| Mudanças de fase | 2 | 4 | 4 609 palavras, 10 blocos; entram Superfusão, Evaporação, ebulição × pressão, ponto crítico e curva de fusão do CO₂ ([38]) |
| Propagação do calor | 2 | 3 | 3 290 palavras; entram os blocos "no dia a dia" ([36]) |
| Estudo dos gases | 1 | 3 | 3 122 palavras numa parte só hoje; entram Mol e Teoria cinética |
| Termodinâmica | 2 | 6 | o subcapítulo que mais cai (10 oficiais, 6 discursivas), 6 054 palavras e 14 exemplos; entram Energia interna, **Transformações cíclicas** ([41]), Mayer e entropia |
| Princípios | 2 | 3 | 3 495 palavras; entra Ângulo visual |
| Espelhos planos | 2 | 3 | 3 647 palavras; entram **Leis da reflexão** e Imagem de objeto extenso |
| Espelhos esféricos | 2 | 4 | 15 figuras de construção; entram Referencial de Gauss e Problemas |
| Refração | 2 | 4 | 4 129 palavras; entra Refração na atmosfera |
| Cor | 1 | 3 | 2 808 palavras numa parte hoje; entram **Luz branca e espectro visível** ([46]), Cores primárias, Filtros e Arco-íris ([51]) |
| Lentes | 2 | 3 | entra a **Equação de Gauss das lentes** ([52]), que hoje não é tópico |
| Instrumentos ópticos | (1 tópico) | 3 | subcapítulo próprio desde 08/11/2026, 4 blocos e 12 figuras |
| Visão humana | 2 | 2 | mesmo número, sem os instrumentos; entra Acomodação visual |
| MHS | 2 | 5 | 4 517 palavras e 13 exemplos; entram Movimentos periódicos e funções horárias, velocidade, aceleração e gráficos ([20], 9 citações) |
| Ondas | 2 | 5 | 6 011 palavras, 15 blocos; entram pulso numa corda, função de onda, Huygens, **Polarização** ([24]) e as interferências |
| Acústica | 2 | 6 | 6 253 palavras, 15 exemplos; entram O som, Velocidade do som, **eco, reverberação, sonar e batimento** ([26]) e Instrumentos musicais ([29]) |

### 2.7 Versão enxuta (se o dono quiser menos partes)
Cada corte abaixo tira uma parte; os três primeiros tiram teoria sem descritor, os outros só deixam partes mais cheias (acima da régua) ou reduzem ao qualitativo o que o programa pede assim.

| Corte | Partes | Custo |
|---|--:|---|
| Efeito Bernoulli fora | −1 (Hidrodinâmica em 1 parte, 1 023 / 4) | nenhum na prova (0 oficiais, fora de [60]) |
| Mayer e entropia fora | −1 (Termodinâmica em 5) | a FIS-0320 (2024) usa entropia e reversibilidade em duas alternativas |
| Teoria cinética fora | −1 (Estudo dos gases em 2) | perde o porquê de $U = \frac{3}{2}nRT$ (Energia interna, em 6.7, continua) |
| Instrumentos ópticos só qualitativos | −1 (2 partes) | sai a conta que a apostila ensina; o programa e a FIS-0297 são qualitativos |
| Cor em 2 partes | −1 | partes de 1 295 e 1 513 palavras (acima da régua); Cor não tem oficial |
| Lentes em 2 partes | −1 | partes de 1 477 e 1 263 palavras, a segunda com 4 exemplos |

Com tudo isso, **69 partes**. Cortar teoria contraria a regra "conteúdo completo" do `quarks-aulas/CLAUDE.md`: decisão do dono.

### 2.8 Tempo total e outros pontos
- **Tempo de vídeo:** 75 partes × 20 min = **25 h**; os 14 blocos (84 oficiais, ~4 a 5 min cada com a resolução) dão **~6 a 7 h**. Total **~31 a 32 h** (o cronograma de hoje, 40 partes, daria 13 h só de partes). Na versão enxuta, ~29 h.
- **Tempo disponível:** PISM II online 2027, Física às **segundas** (no PISM II os dias se invertem: segunda tem Química e Física), 1 h, de 07/06 a 06/12/2027 (prova em 11 e 12/12): **27 segundas, 26 aulas** sem o feriado de 15/11 (antes de recessos do calendário letivo). **Não cabe:** só as partes já ocupam quase todas as aulas, sem os blocos, os exercícios e os Retornos. No PISM I a Física cabia "com pouca folga" (58 partes para 26 aulas). A Teia já prevê isso ("Edital tem que caber": revisão menor, 1 sábado por mês ou juntar conteúdos, e a equipe decide). Os slides também servem ao presencial e ao AE (o AE prevê 51 aulas escolares para as 22 unidades). Decisão 7.
- **Reaproveitar da Física do IF** (`aulas/fisica/if/`, nível de 9º ano, qualitativo: o texto não serve, as figuras e animações sim): `animacoes-termologia.js` (termo-agitacao, termo-equilibrio, termo-escalas, termo-conducao, termo-conveccao, termo-motor), `animacoes-optica.js` (opt-sombra, opt-reflexao, opt-fotons, opt-lupa), `animacoes-ondas.js` (ondas-traco, ondas-lago, ondas-ar, ondas-eco, ondas-espectro); eclipses em `sistema-sol-terra-lua-2`. Da Física do PISM I: a mola (`forca-elastica`) e o pêndulo (`centripeta-2`) para o MHS. Da Teoria do Portal (gestão 25.86): 18 animações de referência (escalas, dilatação, trocas, aquecimento, convecção, gases, ciclo, máquina, eclipse, espelho, esférico, Snell, lente, olho, Stevin, prensa, empuxo, continuidade) em `quarks-gestao/fonte/estudos-ui.js`, e o pulso e as ondas estacionárias em `apostilas/pism2/fisica/portal/animacoes.js`. São em canvas; nos slides precisam virar SVG com `data-anima`, no padrão do motor.
- **Questões Modelo:** todo subcapítulo tem lote (detalhe no `estudo-questoes.md`). Instrumentos ópticos é o mais apertado: só `sala-c15` (6) e o lote do Portal (20), gravado no banco dentro de Visão humana.
- **Oficiais de som classificadas em Ondas:** FIS-0298 (2025) e FIS-0282 (2026) estão no banco em "Ondas › Reflexão, refração e difração" (bloco antigo), mas tratam do som (Acústica: O som e sua propagação; Refração, difração e interferência do som). Como o bloco do PISM é do capítulo inteiro, não muda nada nos slides; só a nota de cada uma.
- **Discursivas:** 21 das 72 válidas da prova do PISM II (metade das de Gases e termodinâmica). O molde de discursiva entra sobretudo em Termodinâmica, Empuxo, Pascal e Espelhos esféricos.

---

## 3. Falhas encontradas (anotadas, não corrigidas: estudo só de leitura)

1. **Endereço da teoria de Fluidos desatualizado em três lugares:** o brief deste estudo, o `apostilas/pism2/fisica/plano.md` (seção "O que o aluno já sabe": "moram no arquivo do cap. 5 do PISM I (`cap05-estatica-e-hidrostatica.md`) … 5.3 … 5.7") e o `apostilas/ae/pism2/fisica/ordem.md` ("a de Fluidos é a do PISM I (`apostilas/pism1/fisica/cap05`)"). Desde 08/11/2026 é `apostilas/pism1/fisica/cap06-hidrostatica-e-hidrodinamica.md`, 6.1 a 6.5. As unidades do AE já apontam para o arquivo certo.
2. **AE da Física do PISM II quebrado pela renumeração de 08/11/2026:** 7 das 22 unidades apontam, na linha `Teoria:`, para um subcapítulo que não existe mais: `cor` (7.2 Cor, hoje 7.5), `espelhos-planos` (7.3, hoje 7.2), `espelhos-esfericos` (7.4, hoje 7.3), `refracao` (7.5, hoje 7.4), `visao-humana` (7.7, hoje 7.8), `movimento-harmonico-simples` (8.2, hoje 8.1) e `ondas` (8.1, hoje 8.2). O `montar_ae.py` (função `teoria`, linha 200) procura a linha exata e para com erro (`next` sem valor padrão) na primeira delas. Além disso: não há unidade para 7.7 Instrumentos ópticos; as "Dicas da teoria" de todas as unidades usam os nomes de bloco de 12/10/2026; a unidade `visao-humana` cita o exemplo "Receita de óculos", que hoje são "Receita para miopia" e "Receita para hipermetropia". Liga-se à pendência aberta de 08/11/2026 ("Slides e apostila da Física do PISM II").
3. **`cronograma.json` (`pism2/fisica`) feito com a teoria de 12/10/2026:** 25 dos 80 tópicos com nome que não existe mais, 53 dos 154 blocos sem parte, Instrumentos ópticos (subcapítulo novo) como tópico de Visão humana, Cor antes de Espelhos, e partes de 2 000 a 3 100 palavras (item 2.3). As lacunas que mais pesam na prova: [26] eco, reverberação, sonar e batimento sem parte nenhuma (as duas oficiais de Oscilações da prova do PISM II são desse descritor), escala arbitrária ([31], discursiva de 2023), transformações cíclicas ([41]), Leis da reflexão, Equação de Gauss das lentes, Luz branca e espectro ([46]) e Polarização ([24], 2026).
4. **`raio-x-provas.md`, seção "PISM II · Física":** lista F20, F22, F28 e F29 como "nunca cobrados", mas eles caíram 9, 12, 5 e 5 vezes na prova do PISM III, como Módulo II; dá "PISM2-F19: 2" em 2016, mas nenhum arquivo de oficial do PISM II cita F19 (as duas de 2016 são de movimento circular, com descritores do PISM I); e mistura nas tabelas as 4 questões do Módulo I (FIS-0469, 0471, 0443, 0356). O `estudo-questoes.md` também acusa o raio-x desatualizado.
5. **`apostilas/programas/fisica.md`, seção "Comparação" (12/10/2026):** ainda diz que falta "vazão e equação da continuidade" e que o sistema não tem esse subcapítulo; a teoria existe desde então (6.5 Hidrodinâmica). Na mesma linha, `pendencias.md` (item de 11/11/2026, "Trilha do PISM sem teoria") continua aberto com "PISM II: Física Hidrodinâmica (vazão e continuidade)", embora a gestão 25.86 (16/11/2026) tenha religado os itens de hidrostática do PISM II ao capítulo certo e a teoria (14 blocos) esteja regravada: **a conferir no sistema** (não confirmei por leitura do banco).
6. **`apostilas/pism2/fisica/plano.md`:** a tabela "Capítulos e subcapítulos" descreve a versão de 12/10/2026 (7.2 Cor, 8.1 Ondas, 8.2 MHS, "Instrumentos ópticos (a conferir)" dentro de Visão humana, 15 blocos na Ondulatória); a teoria de hoje tem 140 blocos e outra ordem. Mesmo caso do PISM I e da Química.
7. **Semente da trilha (`quarks-gestao/editais.json`):** o item `pism2-fis-15` "Instrumentos óticos" aponta para o subcapítulo "Visão humana"; o subcapítulo "Instrumentos ópticos" (que existe no banco: lote `sala-c15`) não está ligado a item nenhum. O `estudo-questoes.md` acusa o mesmo no banco (Modelo de instrumentos gravadas em Visão humana).
8. **`ordem.md` do AE:** diz que a ordem "segue o edital do PISM II", mas o PDF põe Oscilações primeiro e Fluidos por último (págs. 75 a 79). A ordem é a escolhida pelo dono em 26/10/2026; o texto é que está impreciso.

---

## 4. Decisões do dono

| # | Decisão | Recomendação |
|---|---|---|
| 1 | **Número de partes** | **75** (todo o conteúdo da apostila, régua da Física do PISM I), no lugar das 40 do cronograma. Alternativa: 69 na versão enxuta (item 2.7) |
| 2 | **Ordem da Ótica** | **A da apostila** (decisão do dono de 08/11/2026): Princípios → Espelhos planos → Espelhos esféricos → Refração → Cor → Lentes → Instrumentos ópticos → Visão humana. Depois, acertar o AE (falha 2) |
| 3 | **Instrumentos ópticos** | **Subcapítulo próprio** nos slides (`instrumentos-opticos`, 3 partes, antes de Visão humana), como na apostila e no banco, e não um tópico de Visão humana |
| 4 | **Blocos sem descritor** (Efeito Bernoulli, Calores molares e Mayer, Degradação da energia e entropia) | **Manter os três** (conteúdo completo; a entropia ajuda na FIS-0320). Se for preciso enxugar, tirar primeiro Bernoulli (−1 parte, zero oficiais) e depois Mayer e entropia juntos (−1) |
| 5 | **Excessos de profundidade** (prismas e lâmina com fórmula, instrumentos com contas, irradiação com quarta potência, interferência em duas dimensões, função de onda, teoria cinética) | **Manter**, como a 3ª lei de Kepler no PISM I, com a nota "além do programa" nas notas do professor; as questões dessas telas podem ser qualitativas, como a banca |
| 6 | **Ordem dos capítulos** | **Manter a do AE** (Fluidos, Temperatura e calor, Gases e termodinâmica, Ótica, Oscilações e ondas), já decidida em 26/10/2026, embora o PDF e a trilha ponham Fluidos no fim |
| 7 | **Tempo da Teia 2027** (~31 h de slides e blocos para 26 segundas) | Fazer os slides completos (servem também ao presencial e ao AE) e deixar a Teia resolver pelas opções que ela já tem (1 sábado por mês ou juntar conteúdos), com a equipe; se o dono preferir caber nas segundas, escolher a versão enxuta e usar os blocos como aulas de exercícios |
| 8 | **Cronograma** | Depois das decisões: atualizar o `cronograma.json` (75 partes e os 14 blocos do `estudo-questoes.md`, nomes `t` da apostila) e criar o `planejamento/questoes-pism2.md` com blocos e sobras, como no PISM I |
