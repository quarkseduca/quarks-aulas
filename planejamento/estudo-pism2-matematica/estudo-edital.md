# Estudo · Edital × trilha × AE × apostila × slides · Matemática PISM II

Feito em 06/12/2026. É só leitura: nada foi criado nem gravado nos repositórios, fora este relatório. Moldes: `../estudo-pism2-fisica/estudo-edital.md` e `../estudo-pism1-matematica/estudo-edital.md`.

**Decisões do dono que já valem aqui (05/12/2026):**
- As questões dos slides **não precisam estar na apostila**: podem ser Modelo do banco ou oficiais. **Gêmeas nunca** entram. A teoria e os exemplos continuam saindo da apostila do curso.
- Quando faltar Modelo PISM II, pode completar com outros modelos (Modelo IF, exercícios em sala, lotes do AE, Portal), com nota.
- Só ângulos notáveis. O conteúdo da apostila entra completo: nos três estudos do PISM I, o dono manteve os excessos.

**Fontes lidas:**
- **Programa:** `quarks-cerebro/apostilas/programas/matematica-pism.txt`, págs. 110 a 112 (Módulo II). São 3 tópicos estruturantes e **15 descritores**. Os códigos `PISM2-MAT.01` a `.15` do banco são esses descritores, na ordem do PDF.
- **Trilha no sistema:** `quarks-gestao/editais.json` (`pism2` › `Matemática`), com 20 itens, de `pism2-mat-01` a `-20`. Li a semente da branch `claude/nifty-hawking-xye2xh`, igual ao main dc6ba8b0.
- **AE:**
  - `apostilas/ae/pism2/matematica/ordem.md` (25/10/2026);
  - as 19 unidades: linhas `Teoria:` e `Aulas previstas:`, seção "Dicas da teoria" e os exemplos citados em "Depois do exemplo …".
- **Apostila do curso:**
  - `apostilas/pism2/matematica/cap01`, `cap02`, `cap03`, `cap05`, `cap06` e `cap07` (teoria refeita em 08/11/2026, com 82 blocos);
  - `plano.md`;
  - `CORRECOES-APOSTILA-PORTAL.md` (16/11/2026; conferi por amostra que as correções estão no texto).
  - **Não existe `cap04`.** Pelo `plano.md`, o "4.7 Áreas" seria o texto do PISM I reaproveitado (`apostilas/pism1/matematica/cap05-geometria-plana.md`), mas nada foi trazido para o PISM II (item 1.3).
- **Slides:**
  - `quarks-aulas/planejamento/cronograma.json` (`pism2/matematica`: 4 capítulos, **27 partes**, nenhuma pronta, nenhum bloco). Não existe a pasta `aulas/matematica/pism2/`.
  - Para a régua: Matemática do PISM I (51 partes prontas) e Física do PISM II (75 partes).
- **Frequência nas provas:** `apostilas/raio-x-provas.md`, seção "PISM II · Matemática" (77 oficiais da prova do PISM II, 2016 a 2026). O Módulo II que cai na prova do PISM III fica para o `estudo-questoes.md`.
- **Medidas feitas por script:** `/tmp/claude-0/s/833791140277/scratchpad/mat2/apost.py` (palavras, blocos, exemplos e figuras) e `ae.py` (AE × apostila).

---

## 1. Programa do Módulo II, item por item

O Módulo II tem três tópicos estruturantes.
- **Álgebra:**
  - ciclo trigonométrico;
  - funções seno e cosseno;
  - trigonometria em triângulo qualquer;
  - PA e PG;
  - cálculo de grandezas.
- **Geometria:**
  - cálculo de área de superfície;
  - área e volume de sólidos;
  - planificações.
- **Estatística e Probabilidade:**
  - medidas de tendência central e de dispersão;
  - tabelas e gráficos.

O Módulo II não tem probabilidade nem contagem: elas são do Módulo III.

### 1.1 Descritores × trilha × AE × apostila × cronograma

"Caiu" é o número de vezes que o descritor aparece nas 77 oficiais da prova do PISM II (fonte: raio-x). Uma questão pode citar mais de um descritor.

| Descritor | Texto do programa (resumo) | Caiu | Trilha | AE | Apostila | cronograma.json | Situação |
|---|---|--:|---|---|---|---|---|
| .01 | Características das funções seno e cosseno (período, domínio, imagem) pelo ciclo e pelo gráfico | 13 | mat-01, mat-02 | ciclo-trigonometrico; funcoes-trigonometricas | 3.2 inteira (9 blocos); 3.3 › Função seno, Função cosseno, parâmetros | ciclo 1 parte; funções 1 | **3.2 tem 3 578 palavras e 11 exemplos numa parte só**; 6 dos 9 blocos da 3.2 estão sem parte |
| .02 | Fenômenos periódicos reais (ondas, ciclos), com ou sem equações elementares | 5 | mat-02, mat-03 | funcoes-trigonometricas; identidades-e-equacoes | 3.3 › Movimentos periódicos, Fenômenos periódicos; 3.4 › equações | funções 2; identidades 1 | lacunas: "Movimentos periódicos" e os três blocos de equações (o cronograma diz "Equações trigonométricas", nome que não existe mais) |
| .03 | Lei dos senos, lei dos cossenos e áreas | 8 | mat-04 | lei-dos-senos-e-dos-cossenos | 3.1 (3 blocos) | 2 partes | ok; a apostila ensina a **lei dos cossenos primeiro**, e o cronograma, a dos senos |
| .04 | PA como função afim de domínio discreto | 7 | mat-05 | progressao-aritmetica | 2.1 › PA e função afim | PA 2 | ok |
| .05 | PG como função exponencial de domínio discreto | 8 | mat-06 | progressao-geometrica | 2.2 › PG e função exponencial | PG 2 | ok |
| .06 | Termo geral e soma da PA e da PG, incluindo a PG convergente | **17** | mat-05, mat-06 | PA; PG | 2.1 e 2.2 inteiras (12 blocos) | PA 1–2; PG 1–2 | **é o 2º descritor mais cobrado.** Sem parte: Sequências e lei de formação, a definição de PA e de PG, Propriedades e Interpolação |
| .07 | Progressões em juros simples e compostos | 2 | mat-07, mat-08 | juros-simples; juros-compostos | 7.1 › Juros simples, PA e função afim; 7.2 › Montante | JS 1; JC 2 | lacunas: "Juros simples, PA e função afim" (é o próprio descritor) e "Taxas variáveis e desvalorização" |
| .08 | Problemas com área, volume, capacidade e massa | 9 | mat-09 | sistemas-de-medidas | 1.9 (3 blocos) | 2 partes | ok |
| .09 | Área de superfície por reconfiguração e cortes, com dedução de fórmulas | 2 | mat-10 (aponta "Geometria plana › Áreas") | **nenhuma unidade** | **nenhum bloco no PISM II** (o PISM I tem a 5.7 Áreas) | nenhuma parte | **item sem teoria no curso** (1.3) |
| .10 | Áreas totais e volumes de prismas, pirâmides e corpos redondos, inclusive composições | **20** | mat-12 a mat-16 e mat-20 | prismas, piramides, cilindro, cone, esfera, solidos-inscritos-e-circunscritos | 5.1 a 5.5 e 5.7 (22 blocos) | 7 partes | **é o descritor mais cobrado.** Sem parte: Paralelepípedo e cubo, Diagonal, Volume do bloco, Cavalieri, Apótemas, Elementos do cilindro e do cone, Esfera e superfície esférica, Secção plana |
| .11 | Relacionar o sólido com a planificação | 7 | mat-11 | geometria-de-posicao | 5.6 (3 blocos), mais "Área do cone e planificação" (5.4) e "Área do cilindro" (5.3) | 1 parte | ok no conteúdo; a ordem do AE e do cronograma está trocada (2.2) |
| .12 | Média, moda e mediana | **12** | mat-18 | medidas-de-tendencia-central | 6.2 (4 blocos) | 1 parte | **cai todo ano e tem só 1 parte**, que junta 1 912 palavras |
| .13 | Amplitude, variância e desvio padrão | **0** | mat-19 | medidas-de-dispersao | 6.3 (3 blocos) | 1 parte | o raio-x diz que nunca caiu; continua no programa |
| .14 | Tabelas e gráficos de frequências de pesquisas por amostra | 4 | mat-17 | graficos-e-tabelas | 6.1 › População, amostra e variável; Tabela de frequências; Distribuição em classes | 2 partes | lacunas: os três blocos, que entram com outro nome |
| .15 | Comparar dados em colunas, barras, linhas, setores e histograma | 7 | mat-17 | graficos-e-tabelas | 6.1 › gráficos; Histograma | 2 partes | ok |

**Raio-x por subcapítulo** (77 oficiais da prova do PISM II):

| Subcapítulo | Oficiais |
|---|--:|
| Medidas de tendência central | 12 (cai todo ano) |
| Identidades e equações | 9 |
| Progressão geométrica | 9 |
| Progressão aritmética | 8 |
| Geometria de posição | 6 (todas de 2017 a 2020) |
| Lei dos senos e dos cossenos | 5 |
| Pirâmides | 5 |
| Cone | 4 |
| Esfera | 3 |
| Funções trigonométricas | 3 |
| Gráficos e tabelas | 3 |
| Prismas | 3 |
| Sólidos inscritos e circunscritos | 3 |
| Juros compostos | 2 |
| Cilindro | 1 |
| Triângulo retângulo (assunto do PISM I) | 1 |

Ciclo trigonométrico, Sistemas de medidas, Juros simples e Medidas de dispersão não aparecem como subcapítulo de nenhuma oficial. As questões do descritor .08 (9) e do .09 (2) estão classificadas em subcapítulos de sólidos.

O estilo das oficiais:
- 71% são objetivas e 29% discursivas (2 por ano);
- 48% trazem contexto do dia a dia e 32% trazem figura;
- o nível médio é 3,2.

### 1.2 O que a apostila tem além do programa (excessos, como na Física)

| Bloco (subcapítulo) | Palavras | Por que é excesso | Recomendação |
|---|--:|---|---|
| Sequências e lei de formação (2.1) | 680 | o programa não cobra sequências fora da PA e da PG; o `plano.md` a chama de introdução | manter: é a porta da PA |
| Interpolação aritmética (2.1) e Interpolação geométrica (2.2) | 215 e 196 | o "Fora do programa" do `plano.md` ainda põe as duas como fora (falha 5) | manter: são um exemplo do termo geral cada |
| Comprimento de um arco (3.2) | 313 | o programa não fala em arco | manter: radiano sem arco fica sem sentido |
| Tangente de um arco (3.2) | 649 | o programa só cita seno e cosseno; a função tangente foi para o Aprofundamento, mas a tangente do arco ficou | manter, com nota "além do programa" |
| Equações em tangente e soluções em ℝ (3.4) | 419 | o programa fala em equações "elementares"; tangente e solução geral vão além | manter com nota; numa parte enxuta, é o primeiro corte |
| Diagonal do bloco retangular e Princípio de Cavalieri (5.1) | 496 e 714 | não estão escritos no programa | manter: a diagonal cai em prova, e Cavalieri justifica o volume |
| Secção plana da esfera (5.5) | 605 | idem | manter: caiu como discursiva em 2021 (o exemplo usava os números dela até 16/11) |
| Poliedros e relação de Euler (5.6) | 448 | Euler não está no programa | **o dono decidiu manter (08/11/2026)** |
| Taxas variáveis e desvalorização (7.2) | 433 | o programa só diz "juros compostos" | manter: é PG em contexto |

Não há subcapítulo inteiro fora do programa. Probabilidade e contagem são do Módulo III e não estão na apostila do PISM II.

### 1.3 Item do programa sem teoria: descritor .09, "Cálculo de área de superfície"

O descritor do Módulo II repete, palavra por palavra, o descritor .15 do Módulo I.

O curso não tem essa teoria:
- **Apostila do PISM II:** o `plano.md` manda "reaproveitar" a 5.7 Áreas do PISM I como "4.7 Áreas", mas não existe `cap04` e nenhum bloco de áreas planas foi trazido.
- **AE:** não tem unidade de Áreas no PISM II.
- **Cronograma:** não tem parte de Áreas.
- **Trilha:** o `pism2-mat-10` aponta para "Geometria plana › Áreas".

Nos slides o assunto está coberto: a Matemática do PISM I tem **Áreas em 2 partes** (5.7, com 2 911 palavras e 8 exemplos), feitas em 05/12/2026. As 2 oficiais do PISM II que citam o .09 (2016 e 2026) também usam sólidos.

**Recomendação:** não criar parte nova. Usar as duas oficiais nos blocos ou como sobras das partes de Prismas ou de Sólidos, com nota ao professor ("áreas planas: revisar em Áreas, PISM I").

---

## 2. AE × cronograma × apostila do curso

### 2.1 Capítulos

| AE (volumes) e cronograma | Apostila / sistema (banco) | Trilha (`cap`) |
|---|---|---|
| 1 Números e álgebra (Sistemas de medidas, PA, PG, Juros simples, Juros compostos) | Cap. 1 Conjuntos e números (1.9), Cap. 2 Sequências, Cap. 7 Matemática financeira | Conjuntos e números; Sequências; Matemática financeira |
| 2 Trigonometria | Cap. 3 Trigonometria | Trigonometria |
| 3 Geometria espacial | Cap. 5 Geometria espacial | Geometria espacial (Áreas em "Geometria plana") |
| 4 Estatística | Cap. 6 Estatística | Estatística |

Os 4 capítulos do AE servem bem aos blocos "Questões do PISM":
- "Números e álgebra" junta Sequências e Juros (19 oficiais);
- com os capítulos do sistema, Matemática financeira ficaria com 2 oficiais e Sistemas de medidas com nenhuma.

**Recomendação:** manter os 4 capítulos do AE, como no PISM I e na Física do PISM II.

### 2.2 Ordem dos subcapítulos

| | AE e cronograma | Apostila do curso | Trilha (`ordem`) |
|---|---|---|---|
| Números | Medidas → PA → PG → Juros simples → Juros compostos | 1.9 Medidas → 2.1 PA → 2.2 PG → … → **7.1 e 7.2 Juros (no fim)** | Trigonometria primeiro (1 a 4), depois PA → PG → Juros → Medidas → Áreas |
| Trigonometria | Lei dos senos e dos cossenos → Ciclo → Funções → Identidades e equações | igual | Ciclo → Funções → Equações → **Lei dos senos e dos cossenos (por último)** |
| Geometria espacial | **Geometria de posição (primeiro)** → Prismas → Pirâmides → Cilindro → Cone → Esfera → Sólidos | Prismas → Pirâmides → Cilindro → Cone → Esfera → **5.6 Geometria de posição** → 5.7 Sólidos | Planificações primeiro, depois Prismas → … → Composição |
| Estatística | Gráficos → Tendência central → Dispersão | igual | igual |

Observações:
- **Geometria de posição:** o AE e o cronograma a põem primeiro, mas a teoria nova (08/11/2026) supõe que ela venha depois:
  - em "Planificações de corpos redondos": "Cilindro e cone também têm planificação […] **Você já as viu em Cilindro e em Cone**";
  - em "Elementos e classificação" (5.1): "Os poliedros têm um estudo próprio em **Geometria de posição**; aqui o foco é o prisma".
  - A ordem do AE é de 25/10/2026, de antes da teoria nova.
  - **Recomendação:** nos slides, a ordem da apostila (Geometria de posição depois de Esfera e antes de Sólidos); depois, acertar o `ordem.md` do AE (falha 3).
- **Lei dos senos e dos cossenos:** a apostila abre com a **Lei dos cossenos** (o "Pitágoras com correção", 1 055 palavras), depois vem a Lei dos senos, e depois a Área. O cronograma faz Senos → Cossenos + Área. **Recomendação:** a ordem dos blocos da apostila, como no PISM I.
- **Esfera:** a apostila ensina o Volume antes da Área. O cronograma faz Área → Volume. **Recomendação:** a ordem da apostila.
- **Juros logo depois da PG:** a ordem do AE é a melhor (juros simples é PA, juros compostos é PG). Manter.
- **Nomes (`t`):** três diferem da apostila e do banco:
  - "Média, moda e mediana" contra **"Medidas de tendência central"**;
  - "Geometria de posição e planificações" contra **"Geometria de posição"**;
  - "Identidades e equações trigonométricas" contra **"Identidades e equações"**.
  - No PISM I valeu o nome da apostila.

### 2.3 Blocos da apostila que não entram em nenhuma parte do cronograma (39 de 82)

O cronograma foi feito com os nomes de blocos de 12/10/2026. **12 dos 55 tópicos não existem mais**:
- Termo geral da PA;
- Termo geral da PG;
- Seno e cosseno no ciclo;
- Período, amplitude e imagem;
- Equações trigonométricas;
- Planificações de poliedros;
- Cubo e paralelepípedo;
- Volume do prisma;
- Área do cone;
- Pesquisa e tabela de frequências;
- Moda e mediana;
- Variância e desvio padrão.

Blocos de hoje sem parte:
- **2.1 PA:** Sequências e lei de formação; Progressão aritmética; Propriedades da PA; Interpolação aritmética.
- **2.2 PG:** Progressão geométrica; Propriedades da PG; Interpolação geométrica.
- **3.2 Ciclo:**
  - Comprimento de um arco;
  - A circunferência trigonométrica;
  - Simetrias no ciclo;
  - Seno e cosseno de um arco;
  - Sinais do seno e do cosseno;
  - Tangente de um arco.
- **3.3 Funções:** Os parâmetros a e b; Os parâmetros c e d; Movimentos periódicos.
- **3.4 Identidades e equações:** Equações em seno e cosseno; Equações em tangente e soluções em ℝ; Equações que viram imediatas.
- **5.1 Prismas:** Paralelepípedo e cubo; Diagonal do bloco retangular; Volume do bloco retangular; Princípio de Cavalieri e volume do prisma.
- **5.2 Pirâmides:** Apótemas e relações métricas.
- **5.3 Cilindro:** Elementos do cilindro.
- **5.4 Cone:** Elementos do cone; Área do cone e planificação.
- **5.5 Esfera:** Esfera e superfície esférica; Secção plana da esfera.
- **5.6 Geometria de posição:** Poliedros e planificações de poliedros.
- **6.1 Gráficos:** População, amostra e variável; Tabela de frequências; Distribuição em classes.
- **6.2 Tendência central:** Moda; Mediana.
- **6.3 Dispersão:** Variância; Desvio padrão.
- **7.1 Juros simples:** Juros simples, PA e função afim.
- **7.2 Juros compostos:** Taxas variáveis e desvalorização.

Sem lacuna: 1.9 Sistemas de medidas, 3.1 Lei dos senos e dos cossenos e 5.7 Sólidos inscritos e circunscritos.

### 2.4 Tamanho de cada subcapítulo e partes necessárias

**Medida:** é a mesma do estudo do PISM I.
- Palavras: todo o texto de cada bloco `Teoria:`, com as fórmulas e sem as linhas `[IMAGEM]`.
- Exemplos: caixas `::: exemplo`.
- Figuras: linhas `[IMAGEM]`.
- Total: **42 743 palavras, 109 exemplos, 77 figuras e 82 blocos**, todos dentro do programa ou nos excessos do item 1.2.

**Régua:** a Matemática do PISM I pronta (51 partes, com 59 183 + 1 757 palavras de apostila).
- Média de **1 195 palavras e 2,6 exemplos por parte**.
- Por subcapítulo, de 964 (Triângulo retângulo, 3 partes) a 1 455 (Áreas, 2 partes).
- Os maiores subcapítulos numa parte só foram Intervalos (1 529 / 4), Polígonos (1 425) e Ângulos (1 402).
- A Física do PISM II ficou com 1 023 palavras por parte.
- **Regra usada:** até cerca de 1 550 palavras e 4 a 5 exemplos curtos por parte. Acima disso, divide nos limites dos blocos.

| Subcap. | Palavras | Exemplos | Figuras | Blocos | Oficiais PISM II | Aulas no AE | Partes no cronograma | Partes propostas |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| 1.9 Sistemas de medidas | 1 756 | 4 | 3 | 3 | 0 (.08 cai 9) | 2 | 2 | 2 |
| 2.1 Progressão aritmética | 3 246 | 6 | 4 | 6 | 8 | 2 | 2 | 3 |
| 2.2 Progressão geométrica | 3 261 | 6 | 2 | 6 | 9 | 3 | 2 | 3 |
| 7.1 Juros simples | 1 703 | 5 | 1 | 3 | 0 | 2 | 1 | 2 |
| 7.2 Juros compostos | 2 040 | 8 | 2 | 4 | 2 | 2 | 2 | 2 |
| 3.1 Lei dos senos e dos cossenos | 2 334 | 5 | 4 | 3 | 5 | 2 | 2 | 2 |
| 3.2 Ciclo trigonométrico | 3 578 | 11 | 9 | 9 | 0 | 3 | **1** | 3 |
| 3.3 Funções trigonométricas | 3 437 | 6 | 10 | 6 | 3 | 2 | 2 | 3 |
| 3.4 Identidades e equações | 2 298 | 8 | 3 | 4 | 9 | 2 | 1 | 2 |
| 5.1 Prismas | 2 986 | 8 | 9 | 6 | 3 | 3 | 2 | 3 |
| 5.2 Pirâmides | 2 425 | 5 | 6 | 4 | 5 | 2 | 1 | 2 |
| 5.3 Cilindro | 1 696 | 5 | 4 | 3 | 1 | 2 | 1 | 2 |
| 5.4 Cone | 1 849 | 6 | 4 | 3 | 4 | 2 | 1 | 2 |
| 5.5 Esfera | 2 011 | 6 | 3 | 4 | 3 | 2 | 1 | 2 |
| 5.6 Geometria de posição | 1 504 | 4 | 3 | 3 | 6 | 2 | 1 | 1 |
| 5.7 Sólidos inscritos e circunscritos | 1 151 | 5 | 4 | 2 | 3 | 2 | 1 | 1 |
| 6.1 Gráficos e tabelas | 2 391 | 4 | 4 | 6 | 3 | 2 | 2 | 2 |
| 6.2 Medidas de tendência central | 1 912 | 4 | 0 | 4 | 12 | 2 | 1 | 2 |
| 6.3 Medidas de dispersão | 1 165 | 3 | 2 | 3 | 0 | 2 | 1 | 1 |
| **Total** | **42 743** | **109** | **77** | **82** | **76 + 1 do PISM I** | **41** | **27** | **40** |

Com 40 partes, a média fica em **1 069 palavras e 2,7 exemplos por parte**. É a mesma quantidade de exemplos por parte do PISM I (2,6) e fica entre o PISM I e a Física do PISM II em palavras. As 41 "aulas previstas" do AE quase coincidem com as 40 partes.

**Medida bloco a bloco** (palavras / exemplos / figuras):
- **1.9** Comprimento, área e volume 637/1/2 · Massa e capacidade 531/2/1 · Conversão de unidades 588/1/0
- **2.1** Sequências e lei de formação 680/1/1 · Progressão aritmética 662/1/1 · Propriedades da PA 508/1/0 · Interpolação aritmética 215/1/0 · Soma dos termos da PA 640/2/1 · PA e função afim 541/0/1
- **2.2** Progressão geométrica 685/1/0 · Propriedades da PG 573/1/0 · Interpolação geométrica 196/1/0 · Soma dos termos da PG finita 490/2/0 · Soma da PG infinita 585/1/1 · PG e função exponencial 732/0/1
- **3.1** Lei dos cossenos 1055/2/2 · Lei dos senos 684/2/1 · Área de triângulo por seno 595/1/1
- **3.2** Arcos e ângulos em radianos 392/1/1 · Comprimento de um arco 313/2/0 · A circunferência trigonométrica 343/1/1 · Arcos côngruos 461/1/1 · Simetrias no ciclo 249/1/1 · Seno e cosseno de um arco 455/1/1 · Sinais do seno e do cosseno 211/1/1 · Redução ao primeiro quadrante 505/2/1 · Tangente de um arco 649/1/2
- **3.3** Função seno 650/1/2 · Função cosseno 420/0/1 · Os parâmetros a e b: imagem e amplitude 466/1/2 · Os parâmetros c e d: período e deslocamento 580/1/2 · Movimentos periódicos 541/1/1 · Fenômenos periódicos 780/2/2
- **3.4** Relação fundamental 500/2/0 · Equações em seno e cosseno 658/2/2 · Equações em tangente e soluções em ℝ 419/2/1 · Equações que viram imediatas 721/2/0
- **5.1** Elementos e classificação 495/0/2 · Área do prisma 519/2/1 · Paralelepípedo e cubo 313/1/1 · Diagonal do bloco retangular 496/2/1 · Volume do bloco retangular 449/1/1 · Princípio de Cavalieri e volume do prisma 714/2/3
- **5.2** Elementos da pirâmide 458/0/2 · Apótemas e relações métricas 549/1/2 · Área da pirâmide 494/2/1 · Volume da pirâmide 924/2/1
- **5.3** Elementos do cilindro 504/1/2 · Área do cilindro 496/2/1 · Volume do cilindro 696/2/1
- **5.4** Elementos do cone 636/2/2 · Área do cone e planificação 631/2/1 · Volume do cone 582/2/1
- **5.5** Esfera e superfície esférica 289/0/0 · Secção plana da esfera 605/2/2 · Volume da esfera 516/2/1 · Área da superfície esférica 601/2/0
- **5.6** Poliedros e planificações de poliedros 794/1/3 · Planificações de corpos redondos 262/1/0 · Poliedros e relação de Euler 448/2/0
- **5.7** Volumes de sólidos combinados 543/3/2 · Áreas de sólidos combinados 608/2/2
- **6.1** População, amostra e variável 482/0/0 · Tabela de frequências 388/1/0 · Gráficos de colunas, barras e setores 380/1/2 · Gráfico de linhas 301/1/1 · Distribuição em classes 406/0/0 · Histograma 434/1/1
- **6.2** Média aritmética 415/1/0 · Média ponderada 620/2/0 · Moda 258/0/0 · Mediana 619/1/0
- **6.3** Amplitude 191/0/1 · Variância 394/1/1 · Desvio padrão 580/2/0
- **7.1** Cálculo de juros e montante 669/2/0 · Juros simples, PA e função afim 410/1/1 · Taxas equivalentes 624/2/0
- **7.2** Montante 685/3/0 · Taxas variáveis e desvalorização 433/2/1 · Comparação simples e compostos 507/1/1 · Taxas equivalentes 415/2/0

### 2.5 Lista completa proposta (formato do cronograma: `sub` · `t` · `top`)

A lista segue:
- a ordem do AE nos capítulos;
- a ordem da apostila dentro da Geometria espacial, da Lei dos senos e dos cossenos e da Esfera (item 2.2);
- os nomes `t` e `top` da apostila de 08/11/2026.

Entre parênteses: palavras / exemplos.

**Capítulo 1 · Números e álgebra (12 partes)**
1. `sistemas-de-medidas` · Sistemas de medidas · 1 de 2: Comprimento, área e volume; Massa e capacidade (1 168 / 3)
2. idem · 2 de 2: Conversão de unidades (588 / 1; sobra espaço para as oficiais do descritor .08)
3. `progressao-aritmetica` · Progressão aritmética · 1 de 3: Sequências e lei de formação; Progressão aritmética (1 342 / 2)
4. idem · 2 de 3: Propriedades da PA; Interpolação aritmética (723 / 2)
5. idem · 3 de 3: Soma dos termos da PA; PA e função afim (1 181 / 2)
6. `progressao-geometrica` · Progressão geométrica · 1 de 3: Progressão geométrica; Propriedades da PG (1 258 / 2)
7. idem · 2 de 3: Interpolação geométrica; Soma dos termos da PG finita (686 / 3)
8. idem · 3 de 3: Soma da PG infinita; PG e função exponencial (1 317 / 1)
9. `juros-simples` · Juros simples · 1 de 2: Cálculo de juros e montante; Juros simples, PA e função afim (1 079 / 3)
10. idem · 2 de 2: Taxas equivalentes (624 / 2)
11. `juros-compostos` · Juros compostos · 1 de 2: Montante; Taxas variáveis e desvalorização (1 118 / 5, exemplos de duas ou três linhas)
12. idem · 2 de 2: Comparação simples e compostos; Taxas equivalentes (922 / 3)

**Capítulo 2 · Trigonometria (10 partes)**
13. `lei-dos-senos-e-dos-cossenos` · Lei dos senos e dos cossenos · 1 de 2: Lei dos cossenos (1 055 / 2)
14. idem · 2 de 2: Lei dos senos; Área de triângulo por seno (1 279 / 3)
15. `ciclo-trigonometrico` · Ciclo trigonométrico · 1 de 3: Arcos e ângulos em radianos; Comprimento de um arco; A circunferência trigonométrica (1 048 / 4)
16. idem · 2 de 3: Arcos côngruos; Simetrias no ciclo; Seno e cosseno de um arco (1 165 / 3)
17. idem · 3 de 3: Sinais do seno e do cosseno; Redução ao primeiro quadrante; Tangente de um arco (1 365 / 4)
18. `funcoes-trigonometricas` · Funções trigonométricas · 1 de 3: Função seno; Função cosseno (1 070 / 1)
19. idem · 2 de 3: Os parâmetros a e b: imagem e amplitude; Os parâmetros c e d: período e deslocamento (1 046 / 2)
20. idem · 3 de 3: Movimentos periódicos; Fenômenos periódicos (1 321 / 3)
21. `identidades-e-equacoes` · Identidades e equações · 1 de 2: Relação fundamental; Equações em seno e cosseno (1 158 / 4)
22. idem · 2 de 2: Equações em tangente e soluções em ℝ; Equações que viram imediatas (1 140 / 4)

**Capítulo 3 · Geometria espacial (13 partes)**
23. `prismas` · Prismas · 1 de 3: Elementos e classificação; Área do prisma (1 014 / 2)
24. idem · 2 de 3: Paralelepípedo e cubo; Diagonal do bloco retangular (809 / 3)
25. idem · 3 de 3: Volume do bloco retangular; Princípio de Cavalieri e volume do prisma (1 163 / 3)
26. `piramides` · Pirâmides · 1 de 2: Elementos da pirâmide; Apótemas e relações métricas (1 007 / 1)
27. idem · 2 de 2: Área da pirâmide; Volume da pirâmide (1 418 / 4)
28. `cilindro` · Cilindro · 1 de 2: Elementos do cilindro; Área do cilindro (1 000 / 3)
29. idem · 2 de 2: Volume do cilindro (696 / 2)
30. `cone` · Cone · 1 de 2: Elementos do cone; Área do cone e planificação (1 267 / 4)
31. idem · 2 de 2: Volume do cone (582 / 2; cone tem 4 oficiais, e a parte comporta 3 a 4 questões)
32. `esfera` · Esfera · 1 de 2: Esfera e superfície esférica; Secção plana da esfera (894 / 2)
33. idem · 2 de 2: Volume da esfera; Área da superfície esférica (1 117 / 4)
34. `geometria-de-posicao` · Geometria de posição · 1 de 1: Poliedros e planificações de poliedros; Planificações de corpos redondos; Poliedros e relação de Euler (1 504 / 4)
35. `solidos-inscritos-e-circunscritos` · Sólidos inscritos e circunscritos · 1 de 1: Volumes de sólidos combinados; Áreas de sólidos combinados (1 151 / 5)

**Capítulo 4 · Estatística (5 partes)**
36. `graficos-e-tabelas` · Gráficos e tabelas · 1 de 2: População, amostra e variável; Tabela de frequências; Gráficos de colunas, barras e setores (1 250 / 2)
37. idem · 2 de 2: Gráfico de linhas; Distribuição em classes; Histograma (1 141 / 2)
38. `medidas-de-tendencia-central` · Medidas de tendência central · 1 de 2: Média aritmética; Média ponderada (1 035 / 3)
39. idem · 2 de 2: Moda; Mediana (877 / 1)
40. `medidas-de-dispersao` · Medidas de dispersão · 1 de 1: Amplitude; Variância; Desvio padrão (1 165 / 3)

Os blocos "Questões do PISM" de cada capítulo saem do `estudo-questoes.md`.

### 2.6 Onde a proposta diverge do cronograma atual (27 → 40)

| Subcapítulo | Cronograma | Proposta | Motivo |
|---|--:|--:|---|
| PA | 2 | 3 | 6 blocos e 3 246 palavras. Sequências, a definição, Propriedades e Interpolação estavam sem parte |
| PG | 2 | 3 | mesmo caso da PA (3 261 palavras) |
| Juros simples | 1 | 2 | 1 703 palavras e 5 exemplos. "Juros simples, PA e função afim" é o próprio descritor .07 |
| Ciclo trigonométrico | 1 | 3 | 9 blocos, 11 exemplos e 9 figuras numa parte só, o maior desvio do cronograma |
| Funções trigonométricas | 2 | 3 | os parâmetros a, b, c e d e os Movimentos periódicos estavam sem parte |
| Identidades e equações | 1 | 2 | 8 exemplos; é o 2º subcapítulo mais cobrado (9 oficiais) |
| Prismas | 2 | 3 | paralelepípedo, diagonal, volume do bloco e Cavalieri estavam sem parte |
| Pirâmides | 1 | 2 | Apótemas e relações métricas estava sem parte; 5 oficiais |
| Cilindro, Cone e Esfera | 1 cada | 2 cada | os Elementos e a Secção plana estavam sem parte; de 1 696 a 2 011 palavras |
| Medidas de tendência central | 1 | 2 | 12 oficiais (cai todo ano) e 1 912 palavras |
| Ordem | Geometria de posição primeiro; Senos antes de Cossenos; Área da esfera antes do Volume | ordem da apostila | item 2.2 |
| Nomes | 12 tópicos e 3 `t` antigos | nomes de 08/11/2026 | item 2.3 |

Ficam iguais: Sistemas de medidas (2), Juros compostos (2), Lei dos senos e dos cossenos (2), Geometria de posição (1), Sólidos (1), Gráficos e tabelas (2) e Medidas de dispersão (1).

### 2.7 Versão enxuta: 36 partes

É a régua exata do PISM I (1 187 palavras por parte). Saem 4 partes, nos subcapítulos que ficam pouco acima do maior caso de uma parte só do PISM I (Intervalos, 1 529 / 4):

| Subcapítulo | Partes | Como fica |
|---|---|---|
| Sistemas de medidas | 2 → 1 | 1 756 / 4 |
| Juros simples | 2 → 1 | 1 703 / 5 |
| Cilindro | 2 → 1 | 1 696 / 5 |
| Prismas | 3 → 2 | 1: Elementos e classificação; Área do prisma; Paralelepípedo e cubo (1 327 / 3) · 2: Diagonal; Volume do bloco; Cavalieri (1 659 / 5) |

Não convém enxugar o Ciclo, as Funções trigonométricas, a PA, a PG nem a Tendência central: ficariam acima de 1 700 palavras por parte, e quatro deles estão entre os mais cobrados.

### 2.8 Tempo e outros pontos

- **Tempo:** 40 partes de cerca de 20 min dão cerca de 13 h 20 min, mais os blocos de questões. A Matemática do PISM I ficou com cerca de 17 h. A enxuta fica em cerca de 12 h.
- **Figuras:** 77 na apostila.
  - Trigonometria tem 26 (ciclo, gráficos de seno e cosseno, maré) e Geometria espacial tem 33 (perspectiva cavaleira).
  - Os candidatos naturais a animação são o ponto girando no ciclo e desenhando a senoide, os sólidos girando e a planificação se abrindo.
  - O reaproveitamento das animações fica no `estudo-slides.md`.
- **Excessos:** todos ficam, com nota "além do programa" (item 1.2), como decidido no PISM I e na Física do PISM II.

---

## 3. Falhas encontradas (anotadas, não corrigidas: o estudo é só de leitura)

1. **AE · "Dicas da teoria" com os nomes de blocos de 12/10/2026:**
   - 11 das 19 unidades têm dica com título de bloco que não existe mais:
     - ciclo-trigonometrico: "Seno e cosseno no ciclo";
     - cone: "Área do cone";
     - funcoes-trigonometricas: "Período, amplitude e imagem";
     - geometria-de-posicao: "Planificações de poliedros";
     - graficos-e-tabelas: "Pesquisa e tabela de frequências";
     - identidades-e-equacoes: "Equações trigonométricas";
     - medidas-de-dispersao: "Variância e desvio padrão";
     - medidas-de-tendencia-central: "Moda e mediana";
     - prismas: "Cubo e paralelepípedo" e "Volume do prisma";
     - progressao-aritmetica: "Termo geral da PA";
     - progressao-geometrica: "Termo geral da PG".
   - Mais 5 unidades estão sem dica para os blocos novos: cilindro, esfera, juros-simples, juros-compostos e piramides.
   - Só 3 unidades estão certas: sistemas-de-medidas, lei-dos-senos-e-dos-cossenos e solidos-inscritos-e-circunscritos.
   - É o mesmo problema já anotado para a Física do PISM II.
2. **AE · exemplos citados que não existem na teoria** ("Depois do exemplo … da teoria"):
   - "Duas funções" (funcoes-trigonometricas);
   - "Cosseno a partir do seno" (identidades-e-equacoes);
   - "Volume a partir do apótema" (piramides).
3. **AE · ordem da Geometria espacial:** `ordem.md` põe `geometria-de-posicao` antes de `prismas`, mas a teoria de 08/11/2026 diz "Você já as viu em Cilindro e em Cone" (5.6) e manda o estudo dos poliedros para "Geometria de posição" (5.1). O cronograma copia a mesma ordem.
4. **`cronograma.json` (`pism2/matematica`) feito com a teoria de 12/10/2026:**
   - 12 dos 55 tópicos têm nome que não existe mais;
   - 39 dos 82 blocos estão sem parte;
   - o Ciclo trigonométrico inteiro (3 578 palavras, 11 exemplos) está numa parte só;
   - três `t` diferem da apostila e do banco (item 2.2).
5. **`apostilas/pism2/matematica/plano.md`:**
   - a tabela "Capítulos e subcapítulos" ainda descreve os blocos de 12/10/2026 (por exemplo, "Termo geral da PA" e "Cubo e paralelepípedo");
   - a seção "Fora do programa" ainda põe Interpolação aritmética e geométrica e "Poliedros e Relação de Euler (a conferir)" como fora, mas eles estão na teoria desde 08/11/2026, e Euler fica no PISM II por decisão do dono;
   - a linha "4.7 Áreas · Reaproveitar os blocos do PISM I" nunca foi cumprida: não há `cap04`, nem unidade no AE, nem parte no cronograma.
6. **Trilha (`quarks-gestao/editais.json`):** `pism2-mat-10` "Cálculo de área de superfície" aponta para "Geometria plana › Áreas", subcapítulo que a apostila do PISM II não tem. O `estudo-questoes.md` precisa conferir se o banco tem questões Modelo PISM II ligadas a ele. Os outros 19 itens batem com os subcapítulos.
7. **`raio-x-provas.md`, "PISM II · Matemática":** só conta a prova do PISM II. Ainda falta somar o Módulo II que cai na prova do PISM III (como a Física mostrou), e o `estudo-questoes.md` deve conferir. Ele também lista 1 questão de "Triângulo retângulo", que é assunto do PISM I.

---

## 4. Decisões do dono

| # | Decisão | Recomendação |
|---|---|---|
| 1 | **Número de partes** | **40** (todo o conteúdo da apostila; 2,7 exemplos por parte, igual ao PISM I), no lugar das 27 do cronograma. A alternativa é a enxuta de 36 (item 2.7) |
| 2 | **Ordem da Geometria espacial** | **A da apostila:** Prismas → Pirâmides → Cilindro → Cone → Esfera → Geometria de posição → Sólidos, porque a teoria nova supõe Cilindro e Cone antes das planificações. Depois, acertar o `ordem.md` do AE (falha 3) |
| 3 | **Ordem dentro dos subcapítulos** | **A da apostila:** Lei dos cossenos antes da Lei dos senos, e Volume da esfera antes da Área |
| 4 | **Áreas planas (descritor .09)** | **Sem parte nova:** os slides de Áreas do PISM I já cobrem. As 2 oficiais vão para os blocos ou como sobras, com nota. Apagar do `plano.md` a linha "4.7 Áreas" (ou trazer o texto para a apostila, se o dono quiser a apostila completa) |
| 5 | **Excessos** (tangente do arco, equações em tangente, interpolação, Cavalieri, diagonal, secção da esfera, Euler, taxas variáveis) | **Manter**, com nota "além do programa" ao professor. Euler já foi decidido em 08/11/2026 |
| 6 | **Capítulos e nomes** | **Os 4 capítulos do AE** (Números e álgebra, Trigonometria, Geometria espacial, Estatística), na ordem do AE, com os nomes `t` e `top` da apostila de 08/11/2026 |
| 7 | **Cronograma** | Depois das decisões: atualizar o `cronograma.json` (40 partes e os blocos do `estudo-questoes.md`) e criar o `planejamento/questoes-pism2-matematica.md` (ou uma seção no `questoes-pism2.md`) com blocos e sobras. Junto, acertar as falhas 1 a 5 no cérebro |
