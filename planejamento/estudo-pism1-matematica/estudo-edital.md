# Estudo · Edital × AE × apostila × slides · Matemática PISM I

Feito em 05/12/2026, só leitura (nada criado nem gravado nos repositórios). Molde: `quarks-aulas/planejamento/estudo-pism1-fisica/estudo-edital.md`.

**Decisões do dono já recebidas durante o estudo (05/12/2026), aplicadas aqui:**
- Logaritmos, Função logarítmica e Função composta e inversa **não entram** na Matemática do PISM I (hoje são do PISM III; composta e inversa está fora de todos os módulos e foi para o Aprofundamento). Saem da lista.
- Função modular: **ainda sem decisão**. Os dois cenários estão no item 2.6.
- A regra "toda questão dos slides tem de estar na apostila" **foi retirada** (CLAUDE.md do `quarks-aulas`, linha 28): as questões podem ser Modelo do banco ou oficiais, estejam ou não na apostila. Gêmeas continuam fora dos slides. A teoria e os exemplos continuam saindo da apostila do curso.

Fontes lidas:
- Programa: `quarks-cerebro/apostilas/programas/matematica-pism.txt`, págs. 106–109 (Módulo I). O PDF é o "Conteúdo Programático PISM/UFJF" (COPESE), organizado pela BNCC: objetos do conhecimento e descritores. Os códigos `PISM1-MAT.01` a `.15` do banco (usados em `raio-x-provas.md`) são os 15 descritores, na ordem do PDF.
- Trilha no sistema: `quarks-gestao/editais.json` (`pism1` › `Matemática`, 21 itens: mat-01 a mat-15 do edital e mat-16 a mat-21 criados pela Teoria do Portal em 12/11/2026).
- AE: `apostilas/ae/pism1/matematica/ordem.md` (25/10/2026) e as 24 unidades. Cada unidade aponta para a teoria (linha `Teoria:`).
- Apostila do curso: `apostilas/pism1/matematica/cap01..cap05*.md` (refeita em 08/11/2026, 125 blocos) e `plano.md`. **Atenção:** a tabela "Capítulos e subcapítulos" do `plano.md` descreve a versão de 12/10/2026 (o próprio plano avisa); os `.md` dos capítulos são a verdade.
- Slides: `quarks-aulas/planejamento/cronograma.json` (`pism1/matematica`). **São 34 partes, não 36** (7 + 16 + 9 + 2), todas sem `st` (nenhuma feita).
- Frequência nas provas: `apostilas/raio-x-provas.md`, seção "PISM I · Matemática" (77 oficiais, 2016–2026).
- Calibração de tamanho: slides prontos de Matemática do IF (`quarks-aulas/aulas/matematica/if/`, 44 partes) e de Física do PISM I.

---

## 1. Programa do Módulo I, item por item

O Módulo I tem só dois tópicos estruturantes: **Álgebra** e **Geometria**. Não há Números nem Estatística e Probabilidade no Módulo I.

Objetos do conhecimento (literal): *Álgebra*: Conjuntos numéricos; Estudo geral das funções (gráfico, crescimento e decrescimento, estudo do sinal, extremos); Função constante; Função afim; Função quadrática; Função exponencial; Razão e proporção. *Geometria*: Triângulos; Polígonos; Polígonos regulares; Quadriláteros notáveis; Congruência de triângulos; Semelhança de triângulos; Relações métricas e trigonométricas no triângulo retângulo; Áreas de figuras planas.

### 1.1 Descritores × AE × apostila × cronograma

"Caiu" = vezes que o descritor é citado nas 77 oficiais (uma questão pode citar mais de um).

| Descritor | Texto do programa (resumo) | Caiu | AE | Apostila (subcap › bloco) | cronograma.json | Situação |
|---|---|--:|---|---|---|---|
| .01 | Reconhecer N, Z, Q, irracionais e R, propriedades e representações | 4 | conjuntos-numericos | 1.2 (6 blocos) | conj. numéricos (1 parte) | ok; 1.2 tem 2 525 palavras para 1 parte |
| .02 | Operar com conjuntos numéricos e subconjuntos | 9 | conjuntos-e-intervalos; operacoes-potencias-e-radicais | 1.1 Conjuntos; 1.3 › Operações com intervalos; 1.7 | conj. e intervalos 1–2; operações 1 | lacunas: Vazio/unitário/universo, Conjunto das partes (1.1); Potência de expoente inteiro, Raiz enésima, Expoente racional e real (1.7) |
| .03 | Reta real como representação geométrica dos reais | 4 | conjuntos-numericos; conjuntos-e-intervalos | 1.2 › Números reais; 1.3 › **O eixo real** | "Reais e reta numérica" | lacuna: "O eixo real" (1.3) |
| .04 | Interpretar situações (economia, sociedade, Ciências) por gráficos e **taxas de variação** | 3 | conceito-de-funcao; funcao-afim | 3.1 › Leitura e análise de gráficos; 3.2 › **Taxa de variação** | conceito 2; afim 1 | **lacuna: "Taxa de variação"** (o descritor fala nela) |
| .05 | Modelos com funções afim e quadrática | 8 | funcao-afim; funcao-quadratica | 3.2 › Problemas e modelagem; 3.3 › Problemas de otimização; 2.4 › Problemas | afim 2; quadrática 2 | ok |
| .06 | Exponencial em contexto (finanças, população, meia-vida, bactérias, aprendizagem) | 14 | funcao-exponencial (+ porcentagem) | 3.5 › Crescimento e decaimento exponencial; 1.6 › sucessivos (ponte $V(1+i)^n$) | exponencial 1 | ok no conteúdo; 3.5 inteira (2 768 palavras) em 1 parte |
| .07 | Representações de afim, quadrática e exponencial: domínio, contradomínio, imagem, crescimento, raízes, sinal | 20 | conceito, afim, quadrática, exponencial | 3.1 inteira; 3.2; 3.3; 3.5 | conceito 1–2; afim; quadrática; exponencial | **lacunas:** Plano cartesiano, Função: lei e variáveis, Construir o gráfico, Gráficos que você precisa reconhecer, Quando um gráfico é de uma função, Zeros (3.1); Definição e valor num ponto (3.3); Função exponencial (definição), Crescimento, decrescimento e comparação (3.5) |
| .08 | Grandezas dadas pela razão ou pelo produto de outras (velocidade, densidade demográfica, energia elétrica), proporcionalidade e funções associadas | 1 | razao-e-proporcao | 1.5 › **Velocidade média e densidade**, Grandezas DP e IP, **Grandeza proporcional ao produto de outras**; 3.2 › Função linear e proporcionalidade | razão 1–2 | **lacunas:** os dois blocos que são o próprio descritor ("Velocidade média e densidade" e "Grandeza proporcional ao produto de outras") |
| .09 | Converter afim em gráfico, distinguindo o caso proporcional | 1 | funcao-afim | 3.2 › Gráfico, **Crescimento e retas paralelas**, Função linear e proporcionalidade | afim 1–2 | lacuna: "Crescimento e retas paralelas" |
| .10 | Converter quadrática em gráfico, caso $y = kx^2$ | 2 | funcao-quadratica | 3.3 › Gráfico e concavidade (com $y = kx^2$) | quadrática 1 | ok |
| .11 | Funções de uma ou mais sentenças (IR, luz, água, gás) | 5 | funcao-afim | 3.2 › Função afim definida por partes, **Imposto por faixas** | afim 2 ("definida por partes") | lacuna: "Imposto por faixas" (o IR é citado no descritor) |
| .12 | Máximo e mínimo da quadrática em contexto | 5 | funcao-quadratica | 3.3 › Vértice, máximo e mínimo; Problemas de otimização | quadrática 1–2 | ok |
| .13 | Ladrilhamento do plano | 1 | poligonos | 5.5 › Polígonos regulares e ladrilhamento | polígonos (1 parte) | ok; lacuna: "Classificação de polígonos" |
| .14 | Relações métricas e trigonométricas no triângulo retângulo; congruência e semelhança | 21 | triangulos, semelhanca, pitagoras, triangulo-retangulo | 5.2 › Congruência; 5.3; 5.4; 4.6 | triângulos 1; semelhança 1; Pitágoras 1; trig 1–2 | **o descritor mais cobrado com só 4 partes**; lacunas: Triângulo qualquer (5.4), Relações entre seno, cosseno e tangente (4.6), Propriedades do isósceles e do retângulo (5.2) |
| .15 | Áreas por reconfiguração e cortes, dedução de fórmulas, situações reais | 18 | areas | 5.7 (9 blocos) | áreas 1–2 | lacunas: Unidades de área, Polígonos regulares, Razão entre áreas de figuras semelhantes |

**Raio-x (subcapítulos mais cobrados no PISM I, 77 oficiais):** Função quadrática 13; Função exponencial 9; Áreas 9; Função afim 6; Triângulo retângulo 5; Logaritmos e função logarítmica 5 (hoje Módulo III); Conceito de função 4; Inequações 4; Semelhança 4; Conjuntos 3; Conjuntos numéricos 3; Pitágoras 3; Polígonos 2; Circunferência, Eq. 2º grau, Intervalos, Operações, Quadriláteros 1 cada; PG 1 e Sistemas de medidas 1 (Módulo II). **Dentro do Módulo I de hoje: 70 oficiais** (69 válidas: MAT-0046, 2023, função afim, foi anulada).

### 1.2 O que está no cronograma (e no AE) mas fora do programa do Módulo I

Conferido no PDF: Módulo I não tem módulo, função modular, composição nem inversa. **Logaritmos e Função logarítmica estão escritos no Módulo III** (pág. 113: "Logaritmos · Função logarítmica", com pH, abalos sísmicos e a comparação exponencial × logarítmica). Composta e inversa não aparece em nenhum módulo.

| Subcapítulo | Partes no cronograma | AE | Teoria que o AE usa | Situação |
|---|--:|---|---|---|
| Função modular | 2 | funcao-modular (acréscimo do dono, 25/10/2026: "a escola costuma dar no 1º ano") | `espcex/matematica/cap04-funcao-modular.md` (3.4; 4 blocos, 2 175 palavras, 6 exemplos) | **fora do programa; dono ainda decide** (item 2.6) |
| Função composta e inversa | 1 | funcao-composta-e-inversa | `espcex/matematica/cap02-funcoes.md` (3.8) | **sai (dono, 05/12/2026)** |
| Logaritmos | 2 | logaritmos | `pism3/matematica/cap02-funcoes.md` (2.6) | **sai (dono, 05/12/2026)** |
| Função logarítmica | 1 | funcao-logaritmica | `pism3/matematica/cap02-funcoes.md` (2.7) | **sai (dono, 05/12/2026)** |

A apostila do PISM I confirma: modular, composta e inversa foram para o **Aprofundamento** e logaritmos para o PISM III (decisão de 08/11/2026). As próprias unidades do AE avisam "esta unidade não cai no PISM I". O AE pode continuar com elas (serve à escola); os slides do PISM I não precisam acompanhar.

Também fora do Módulo I, mas **dentro da apostila** (excessos, como na Física): Porcentagem inteira (não é objeto do Módulo I; entra como ponte para a exponencial e a trilha tem o item mat-18), com Lucro e prejuízo e Câmbio; Divisão proporcional; Notação científica e Potência de expoente real; Conjunto das partes; Equações do 2º grau e Inequações (ferramentas: a trilha tem mat-19 e mat-20); Ângulos e paralelismo; Circunferência com Posições relativas e Ângulos na circunferência (a trilha mat-21 inclui os dois; 1 oficial de 2021 é de ângulo inscrito); Pontos notáveis do triângulo; Inequações exponenciais e Equações com mudança de variável. A regra "conteúdo completo" manda pôr nos slides; os que poderiam sair estão no item 2.7.

### 1.3 Item do programa sem teoria na apostila

Nenhum descritor fica sem teoria. A lacuna real é de **conteúdo que a prova cobra e a apostila não tem**:
- **Inequação-produto e inequação-quociente (quadro de sinais):** as **4 oficiais do PISM I em Inequações** (2016, 2018, 2020, 2021) são todas desse tipo. A apostila mandou o assunto para o Aprofundamento (`aprofundamento/matematica/cap04-algebra.md`, 4.8: 3 blocos, 1 757 palavras, 5 exemplos). O item mat-20 da trilha já o inclui, e a Teoria do Portal o ensina (decisão 2 de 12/11/2026). Hoje o cronograma não tem nada dele. Decisão no item 3.

---

## 2. AE × cronograma × apostila do curso

### 2.1 Capítulos
| AE (volumes) | cronograma.json | Apostila / sistema | Observação |
|---|---|---|---|
| Conjuntos e números | 1 Conjuntos e números | Cap. 1 Conjuntos e números | igual |
| Álgebra (com as funções) | 2 Álgebra (Eq. 2º grau, Inequações e todas as funções) | Cap. 2 **Álgebra** (Eq. 2º grau, Inequações) + Cap. 3 **Funções** | o AE e o cronograma juntam; a apostila e o sistema separam |
| Geometria plana | 3 Geometria plana | Cap. 5 Geometria plana | número diferente |
| Trigonometria | 4 Trigonometria | Cap. 4 Trigonometria | a apostila põe antes da Geometria |

O capítulo decide os blocos "Questões do PISM". Com o "Álgebra" do AE, o bloco junta 36 oficiais (Inequações 4, Eq. 2º grau 1, funções 31); com os capítulos do sistema, Álgebra fica com 5 e Funções com 31.

### 2.2 Ordem dos subcapítulos (três ordens diferentes)
| | AE e cronograma | Apostila do curso | Trilha (`editais.json`) |
|---|---|---|---|
| Cap. 1 | Conjuntos **+ Intervalos** → Conj. numéricos → **Operações** → Razão → Porcentagem | 1.1 Conjuntos → 1.2 Numéricos → 1.3 Intervalos → 1.5 Razão → 1.6 Porcentagem → **1.7 Operações (no fim)** | Conjuntos → Numéricos (com intervalos) → Potências e raízes → Razão → Porcentagem |
| Álgebra/Funções | Eq. 2º grau → Inequações → Conceito → Afim → Quadrática → [modular, composta] → Exponencial → [log, f. log] | igual, sem os extras | Conceito → Afim → Partes → **Eq. 2º grau** → Quadrática → Máx./mín. → **Inequações** → Exponencial |
| Geometria e Trig. | Ângulos → Triângulos → Semelhança → Pitágoras → Polígonos → **Quadriláteros** → Circunferência → Áreas → **Trigonometria (por último)** | **Trigonometria antes** de toda a Geometria; Quadriláteros (5.9) **depois** de Áreas | Triângulos → Semelhança → Pitágoras → **Triângulo retângulo** → Quadriláteros → Polígonos → Circunferência → Áreas |

Observações:
- **Intervalos:** o AE junta Conjuntos (1.1) e Intervalos (1.3) numa unidade e a põe **antes** de Conjuntos numéricos. Mas intervalo é um pedaço da reta real, que só é apresentada em 1.2 (a apostila e a trilha põem Intervalos depois dos reais). Para os slides, o natural é separar em dois `sub` ("conjuntos" e "intervalos") e pôr Intervalos logo depois de Conjuntos numéricos. Precisa de decisão porque a regra diz que a ordem dos slides é a do AE.
- **Trigonometria:** a ordem do AE (depois de Pitágoras e Semelhança) é a melhor; a teoria da 4.6 usa Pitágoras e semelhança "como conhecimentos do fundamental" justamente porque a apostila a pôs antes. Seguir o AE.
- **Operações antes de Razão e Quadriláteros antes de Áreas:** a ordem do AE é a melhor. A apostila publicada pode ser reordenada pelas setas do Construtor (08/11/2026).
- **Dentro dos subcapítulos:** Quadriláteros na apostila é Paralelogramos → Propriedades → Trapézios (no cronograma, Trapézios vem antes de Propriedades); em 3.1, a apostila põe "Leitura e análise de gráficos" no fim, depois de Zeros, Sinal e Crescimento (o cronograma põe antes). A proposta abaixo segue a ordem dos blocos da apostila.
- **Nomes (`t`):** o cronograma usa o nome da unidade do AE "Operações, potências e radicais"; na apostila e no sistema o subcapítulo é "Operações e expressões numéricas". As outras batem.

### 2.3 Blocos da apostila que não entram em nenhuma parte do cronograma (39 de 125)
- **1.1 Conjuntos:** Vazio, unitário, finito e universo; Conjunto das partes.
- **1.3 Intervalos:** O eixo real.
- **1.5 Razão e proporção:** Velocidade média e densidade; **Divisão em partes diretamente proporcionais**; **Divisão em partes inversamente proporcionais**; Grandeza proporcional ao produto de outras.
- **1.6 Porcentagem:** **Lucro e prejuízo**; **Câmbio**.
- **1.7 Operações:** Potência de expoente inteiro; Notação científica; Raiz enésima de um número real; Potência de expoente racional e real. (O cronograma junta o subcapítulo inteiro, 3 119 palavras, numa parte só.)
- **2.6 Inequações:** Inequações e gráficos.
- **3.1 Conceito de função:** Plano cartesiano; Função: lei e variáveis; Construir o gráfico de uma função; Gráficos que você precisa reconhecer; Quando um gráfico é de uma função; Zeros de uma função.
- **3.2 Função afim:** Taxa de variação; Crescimento e retas paralelas; Imposto por faixas.
- **3.3 Função quadrática:** Definição e valor num ponto; Inequações do 2º grau (o "Estudo do sinal" do cronograma pode ter querido incluir; na apostila são dois blocos).
- **3.5 Função exponencial:** Função exponencial (definição); Crescimento, decrescimento e comparação; Equações com mudança de variável; **Inequações exponenciais**.
- **4.6 Triângulo retângulo:** Relações entre seno, cosseno e tangente.
- **5.2 Triângulos:** Propriedades do triângulo isósceles e do retângulo; Pontos notáveis (baricentro, incentro, circuncentro, ortocentro).
- **5.4 Teorema de Pitágoras:** Triângulo qualquer: agudo, reto ou obtuso.
- **5.5 Polígonos:** Classificação de polígonos.
- **5.6 Circunferência e círculo:** **Posições relativas**; **Ângulos na circunferência**.
- **5.7 Áreas:** Unidades de área; Polígonos regulares; Razão entre áreas de figuras semelhantes.

Sem lacuna: 2.4 Equações do 2º grau, 5.1 Ângulos e paralelismo, 5.3 Semelhança (o cronograma junta "Semelhança de figuras" e "Casos" em "Semelhança de triângulos") e **5.9 Quadriláteros** (os 3 blocos estão no cronograma; só a ordem difere).

Nomes que juntam blocos: "Operações com conjuntos" = União e interseção + Diferença e complementar; "Naturais e inteiros"; "Racionais e dízimas periódicas" = Racionais e representação decimal + Dízimas; "Razão e escala" = Razão + Escala; "Proporção e propriedades" = Proporção e propriedade fundamental + Outras propriedades; "Crescimento, decrescimento e sinal" = Estudo do sinal + Crescimento e decrescimento; "Áreas de quadriláteros" = Retângulo, quadrado e paralelogramo + Trapézio e losango; "Área do círculo e partes" = Área do círculo + Setor, segmento e coroa.

### 2.4 Tamanho de cada subcapítulo e partes necessárias

**Medida:** palavras de cada bloco `Teoria:` contadas como na Física (texto inteiro, com as fórmulas; sem as linhas `[IMAGEM]`); exemplos = caixas `::: exemplo`; figuras = `[IMAGEM]`. Total: **59 183 palavras, 132 exemplos, 107 figuras**. A Matemática tem muita fórmula: sem o LaTeX, o texto corrido dá 45 600 palavras (Bhaskara: 651 com fórmulas, 308 sem).

**Régua:** na Física, de 1 000 a 1 350 palavras e até 3 exemplos por parte de 20 min. Na Matemática do IF (pronta), a média ficou em ~1 000–1 200 palavras e 3 a 5 exemplos por parte (exemplos de Matemática são curtos: 70 a 120 palavras), com 12 a 23 telas. A densidade mínima de texto da Matemática diminui o que vai escrito na tela, mas não o tempo das contas (um clique por linha). Regra usada: **número de partes ≈ palavras ÷ 1 200** (arredondado), **nenhuma parte acima de ~1 550 palavras**, até 4 exemplos (5 a 6 só onde os exemplos são de uma linha, como em Porcentagem), sempre cortando entre blocos e na ordem da apostila.

| Subcap. | Palavras | Exemplos | Figuras | Blocos | Oficiais PISM I | Partes no cronograma | Partes propostas |
|---|--:|--:|--:|--:|--:|--:|--:|
| 1.1 Conjuntos | 4 049 | 9 | 7 | 7 | 3 | 1½ (junto com Intervalos) | 3 |
| 1.2 Conjuntos numéricos | 2 525 | 6 | 2 | 6 | 3 | 1 | 2 |
| 1.3 Intervalos | 1 529 | 4 | 5 | 3 | 1 | ½ | 1 |
| 1.7 Operações e expressões numéricas | 3 119 | 7 | 0 | 8 | 1 | 1 | 3 |
| 1.5 Razão e proporção | 5 986 | 13 | 4 | 12 | 0 | 2 | 5 |
| 1.6 Porcentagem | 2 718 | 11 | 1 | 5 | 0 | 1 | 2 |
| 2.4 Equações do 2º grau | 2 448 | 5 | 2 | 5 | 1 | 2 | 2 |
| 2.6 Inequações | 1 744 | 4 | 2 | 3 | 4 | 1 | 2 |
| 3.1 Conceito de função | 5 096 | 6 | 12 | 11 | 4 | 2 | 4 |
| 3.2 Função afim | 5 027 | 8 | 11 | 9 | 6 (1 anulada) | 2 | 4 |
| 3.3 Função quadrática | 4 533 | 9 | 12 | 8 | 13 | 2 | 4 (5 com produto-quociente) |
| 3.5 Função exponencial | 2 768 | 7 | 4 | 7 | 9 | 1 | 2 |
| 5.1 Ângulos e paralelismo | 1 402 | 4 | 2 | 3 | 0 | 1 | 1 |
| 5.2 Triângulos | 2 174 | 6 | 4 | 6 | 0 | 1 | 2 |
| 5.3 Semelhança e Teorema de Tales | 1 788 | 6 | 5 | 4 | 4 | 1 | 2 |
| 5.4 Teorema de Pitágoras | 1 660 | 6 | 2 | 4 | 3 | 1 | 2 |
| 5.5 Polígonos | 1 425 | 4 | 3 | 4 | 2 | 1 | 1 |
| 5.9 Quadriláteros | 1 254 | 3 | 3 | 3 | 1 | 1 | 1 |
| 5.6 Circunferência e círculo | 2 136 | 5 | 9 | 4 | 1 | 1 | 2 |
| 5.7 Áreas | 2 911 | 8 | 9 | 9 | 9 | 2 | 2 |
| 4.6 Triângulo retângulo | 2 891 | 6 | 8 | 4 | 5 | 2 | 3 |
| **Total dentro do programa** | **59 183** | **132** | **107** | **125** | **70** | **28** | **50** |
| (Função modular, do AE; teoria da EsPCEx) | 2 175 | 6 | 3 | 4 | 0 | 2 | 0 ou 2 |
| (Composta e inversa, Logaritmos, F. logarítmica) | | | | | (5 de log, antigos) | 4 | 0 (dono, 05/12) |
| (Inequação-produto e quociente, do Aprofundamento) | 1 757 | 5 | 6 | 3 | 4 (as de Inequações) | 0 | 0 ou 1 |

Medida bloco a bloco (palavras / exemplos / figuras):
- **1.1** Representação e pertinência 546/1/1 · Vazio, unitário, finito e universo 448/1/0 · Subconjuntos e inclusão 538/1/0 · Conjunto das partes 494/1/0 · União e interseção 586/1/2 · Diferença e complementar 613/2/2 · Diagramas de Venn e problemas de contagem 824/2/2
- **1.2** Naturais 282/1/0 · Inteiros 541/1/0 · Racionais e representação decimal 453/0/0 · Dízimas periódicas e fração geratriz 351/2/0 · Irracionais 444/1/1 · Números reais 454/1/1
- **1.3** O eixo real 331/1/2 · Representação de intervalos 565/1/1 · Operações com intervalos 633/2/2
- **1.5** Razão 527/1/1 · Velocidade média e densidade 404/1/0 · Escala 419/1/0 · Proporção e propriedade fundamental 598/1/0 · Outras propriedades 612/1/0 · Grandezas DP 523/1/1 · Grandezas IP 449/1/1 · Divisão em partes DP 505/1/1 · Divisão em partes IP 469/1/0 · Regra de três simples 502/1/0 · Regra de três composta 409/2/0 · Grandeza proporcional ao produto de outras 569/1/0
- **1.6** Cálculo de porcentagem 597/2/0 · Aumentos e descontos 590/3/1 · Sucessivos 484/2/0 · Lucro e prejuízo 574/2/0 · Câmbio 473/2/0
- **1.7** Frações e números decimais 241/1 · Potência de expoente inteiro 385/1 · Potenciação e suas propriedades 417/1 · Notação científica 399/1 · Raiz enésima 315/0 · Radiciação e simplificação 528/1 · Racionalização 327/1 · Potência de expoente racional e real 507/1 (sem figuras)
- **2.4** Incompletas 483/1/0 · Bhaskara 651/1/1 · Discriminante 391/1/0 · Soma e produto 401/1/0 · Problemas 522/1/1
- **2.6** Inequações do 1º grau 777/2/0 · Inequações e gráficos 364/1/1 · Sistemas de inequações 603/1/1
- **3.1** Plano cartesiano 580/1/1 · Função: lei e variáveis 446/0/0 · Definição e notação 676/1/2 · Domínio, contradomínio e imagem 600/1/0 · Construir o gráfico 336/1/2 · Gráficos que você precisa reconhecer 328/0/1 · Quando um gráfico é de uma função 454/1/3 · Zeros 398/0/0 · Estudo do sinal 331/0/1 · Crescimento e decrescimento 411/0/1 · Leitura e análise de gráficos 536/1/1
- **3.2** Função afim e coeficientes 663/1/0 · Gráfico 464/0/2 · Taxa de variação 821/2/1 · Crescimento e retas paralelas 507/1/2 · Zero e estudo do sinal 531/1/1 · Função linear e proporcionalidade 376/0/1 · Definida por partes 562/1/2 · Imposto por faixas 396/1/1 · Problemas e modelagem 707/1/1
- **3.3** Definição e valor num ponto 507/1/0 · Gráfico e concavidade 467/0/2 · Zeros 424/1/1 · Vértice, máximo e mínimo 653/1/2 · Forma fatorada e canônica 534/2/0 · Estudo do sinal 478/1/3 · Inequações do 2º grau 726/1/2 · Problemas de otimização 744/2/2
- **3.5** Função exponencial 325/0/0 · Gráfico 433/1/1 · Crescimento, decrescimento e comparação 239/1/1 · Equações exponenciais 396/1/0 · Equações com mudança de variável 354/1/0 · Inequações exponenciais 386/1/0 · Crescimento e decaimento exponencial 635/2/2
- **4.6** Seno, cosseno e tangente 711/1/3 · Relações entre seno, cosseno e tangente 541/1/1 · Ângulos notáveis 665/1/1 · Problemas de altura e distância 974/3/3
- **5.1** Classificação de ângulos 428/1/0 · Complementares e suplementares 364/1/0 · Paralelas cortadas por transversal 610/2/2
- **5.2** Classificação 263/0/0 · Soma dos ângulos e ângulo externo 325/2/1 · Condição de existência 243/1/0 · Congruência 461/0/0 · Propriedades do isósceles e do retângulo 375/2/1 · Pontos notáveis 507/1/2
- **5.3** Teorema de Tales 533/2/2 · Semelhança de figuras e de triângulos 322/0/1 · Casos de semelhança 509/3/2 · Razão de semelhança e de áreas 424/1/0
- **5.4** Teorema de Pitágoras 388/1/1 · Triângulo qualquer 286/1/0 · Relações métricas 565/2/1 · Diagonal do quadrado e altura do equilátero 421/2/0
- **5.5** Classificação de polígonos 391/0/1 · Soma dos ângulos 285/1/1 · Regulares e ladrilhamento 408/2/1 · Número de diagonais 341/1/0
- **5.6** Elementos 511/1/2 · Posições relativas 567/1/3 · Ângulos na circunferência 488/1/3 · Comprimento e arcos 570/2/1
- **5.7** Unidades de área 394/1/1 · Retângulo, quadrado e paralelogramo 241/0/1 · Triângulos 298/1/1 · Trapézio e losango 277/1/1 · Polígonos regulares 275/1/1 · Círculo 318/1/1 · Setor, segmento e coroa 413/1/1 · Razão entre áreas semelhantes 278/1/1 · Figuras compostas 417/1/1
- **5.9** Paralelogramos 378/1/2 · Propriedades dos quadriláteros 384/1/0 · Trapézios 492/1/1

### 2.5 Lista completa proposta (formato do cronograma: `sub` · `t` · `top`)

Ordem do AE, com Intervalos depois de Conjuntos numéricos e os capítulos do sistema (decisões no item 3). Entre parênteses: palavras / exemplos.

**Capítulo 1 · Conjuntos e números (16 partes)**
1. `conjuntos` · Conjuntos · 1 de 3: Representação e pertinência; Vazio, unitário, finito e universo; Subconjuntos e inclusão (1 532 / 3)
2. `conjuntos` · Conjuntos · 2 de 3: Conjunto das partes; União e interseção (1 080 / 2)
3. `conjuntos` · Conjuntos · 3 de 3: Diferença e complementar; Diagramas de Venn e problemas de contagem (1 437 / 4)
4. `conjuntos-numericos` · Conjuntos numéricos · 1 de 2: Naturais; Inteiros; Racionais e representação decimal (1 276 / 2)
5. `conjuntos-numericos` · Conjuntos numéricos · 2 de 2: Dízimas periódicas e fração geratriz; Irracionais; Números reais (1 249 / 4)
6. `intervalos` · Intervalos · 1 de 1: O eixo real; Representação de intervalos; Operações com intervalos (1 529 / 4)
7. `operacoes-e-expressoes-numericas` · Operações e expressões numéricas · 1 de 3: Frações e números decimais; Potência de expoente inteiro; Potenciação e suas propriedades (1 043 / 3)
8. idem · 2 de 3: Notação científica; Raiz enésima de um número real; Radiciação e simplificação de radicais (1 242 / 2)
9. idem · 3 de 3: Racionalização de denominadores; Potência de expoente racional e real (834 / 2)
10. `razao-e-proporcao` · Razão e proporção · 1 de 5: Razão; Velocidade média e densidade; Escala (1 350 / 3)
11. idem · 2 de 5: Proporção e propriedade fundamental; Outras propriedades das proporções (1 210 / 2)
12. idem · 3 de 5: Grandezas diretamente proporcionais; Grandezas inversamente proporcionais (972 / 2)
13. idem · 4 de 5: Divisão em partes diretamente proporcionais; Divisão em partes inversamente proporcionais; Regra de três simples (1 476 / 3)
14. idem · 5 de 5: Regra de três composta; Grandeza proporcional ao produto de outras (978 / 3)
15. `porcentagem` · Porcentagem · 1 de 2: Cálculo de porcentagem; Aumentos e descontos (1 187 / 5)
16. `porcentagem` · Porcentagem · 2 de 2: Aumentos e descontos sucessivos; Lucro e prejuízo; Câmbio (1 531 / 6, exemplos de uma ou duas linhas)
- Conjuntos e números · Questões do PISM (8 oficiais: conjuntos 3, numéricos 3, intervalos 1, operações 1)

**Capítulo 2 · Álgebra (4 partes)**
17. `equacoes-do-2o-grau` · Equações do 2º grau · 1 de 2: Equações incompletas; Fórmula de Bhaskara (1 134 / 2)
18. idem · 2 de 2: Discriminante e natureza das raízes; Soma e produto das raízes; Problemas com equações do 2º grau (1 314 / 3)
19. `inequacoes` · Inequações · 1 de 2: Inequações do 1º grau (777 / 2)
20. `inequacoes` · Inequações · 2 de 2: Inequações e gráficos; Sistemas de inequações (967 / 2)
- Álgebra · Questões do PISM (5 oficiais: inequações 4, todas produto/quociente; eq. 2º grau 1)

**Capítulo 3 · Funções (14 partes; 15 com produto-quociente; +2 com modular)**
21. `conceito-de-funcao` · Conceito de função · 1 de 4: Plano cartesiano; Função: lei e variáveis (1 026 / 1)
22. idem · 2 de 4: Definição e notação; Domínio, contradomínio e imagem (1 276 / 2)
23. idem · 3 de 4: Construir o gráfico de uma função; Gráficos que você precisa reconhecer; Quando um gráfico é de uma função; Zeros de uma função (1 516 / 2)
24. idem · 4 de 4: Estudo do sinal; Crescimento e decrescimento; Leitura e análise de gráficos (1 278 / 1)
25. `funcao-afim` · Função afim · 1 de 4: Função afim e coeficientes; Gráfico da função afim (1 127 / 1)
26. idem · 2 de 4: Taxa de variação; Crescimento e retas paralelas (1 328 / 3)
27. idem · 3 de 4: Zero e estudo do sinal; Função linear e proporcionalidade; Função afim definida por partes (1 469 / 2)
28. idem · 4 de 4: Imposto por faixas; Problemas e modelagem com função afim (1 103 / 2)
29. `funcao-quadratica` · Função quadrática · 1 de 4: Definição e valor num ponto; Gráfico e concavidade (974 / 1)
30. idem · 2 de 4: Zeros da função quadrática; Vértice, máximo e mínimo (1 077 / 2)
31. idem · 3 de 4: Forma fatorada e canônica; Estudo do sinal (1 012 / 3)
32. idem · 4 de 4: Inequações do 2º grau; Problemas de otimização (1 470 / 3)
   - *Com produto-quociente (5 partes):* 4 de 5: Inequações do 2º grau; Inequações produto e quociente (quadro de sinais) (~1 250 / 3, bloco novo no nível da prova); 5 de 5: Problemas de otimização (744 / 2, mais as questões de máximo e mínimo)
33. `funcao-exponencial` · Função exponencial · 1 de 2: Função exponencial; Gráfico da função exponencial; Crescimento, decrescimento e comparação; Equações exponenciais (1 393 / 3)
34. idem · 2 de 2: Equações com mudança de variável; Inequações exponenciais; Crescimento e decaimento exponencial (1 375 / 4)
- Funções · Questões do PISM (31 válidas: quadrática 13, exponencial 9, afim 5, conceito 4)

**Capítulo 4 · Geometria plana (13 partes)**
35. `angulos-e-paralelismo` · Ângulos e paralelismo · 1 de 1: Classificação de ângulos; Ângulos complementares e suplementares; Retas paralelas cortadas por transversal (1 402 / 4)
36. `triangulos` · Triângulos · 1 de 2: Classificação; Soma dos ângulos internos e ângulo externo; Condição de existência; Congruência de triângulos (1 292 / 3)
37. `triangulos` · Triângulos · 2 de 2: Propriedades do triângulo isósceles e do retângulo; Pontos notáveis (882 / 3)
38. `semelhanca-e-teorema-de-tales` · Semelhança e Teorema de Tales · 1 de 2: Teorema de Tales; Semelhança de figuras e de triângulos (855 / 2)
39. idem · 2 de 2: Casos de semelhança de triângulos; Razão de semelhança e de áreas (933 / 4)
40. `teorema-de-pitagoras` · Teorema de Pitágoras · 1 de 2: Teorema de Pitágoras; Triângulo qualquer: agudo, reto ou obtuso (674 / 2)
41. idem · 2 de 2: Relações métricas no triângulo retângulo; Diagonal do quadrado e altura do triângulo equilátero (986 / 4)
42. `poligonos` · Polígonos · 1 de 1: Classificação de polígonos; Soma dos ângulos internos e externos; Polígonos regulares e ladrilhamento; Número de diagonais (1 425 / 4)
43. `quadrilateros` · Quadriláteros · 1 de 1: Paralelogramos; Propriedades dos quadriláteros; Trapézios (1 254 / 3)
44. `circunferencia-e-circulo` · Circunferência e círculo · 1 de 2: Elementos da circunferência; Posições relativas (1 078 / 2)
45. idem · 2 de 2: Ângulos na circunferência; Comprimento da circunferência e arcos (1 058 / 3)
46. `areas` · Áreas · 1 de 2: Unidades de área; Retângulo, quadrado e paralelogramo; Área de triângulos; Trapézio e losango; Polígonos regulares (1 485 / 4)
47. `areas` · Áreas · 2 de 2: Área do círculo; Setor, segmento e coroa circular; Razão entre áreas de figuras semelhantes; Áreas de figuras compostas (1 426 / 4)
- Geometria plana · Questões do PISM (20: áreas 9, semelhança 4, Pitágoras 3, polígonos 2, circunferência 1, quadriláteros 1)

**Capítulo 5 · Trigonometria (3 partes)**
48. `triangulo-retangulo` · Triângulo retângulo · 1 de 3: Seno, cosseno e tangente (711 / 1)
49. idem · 2 de 3: Relações entre seno, cosseno e tangente; Ângulos notáveis (1 206 / 2)
50. idem · 3 de 3: Problemas de altura e distância (974 / 3)
- Trigonometria · Questões do PISM (5)

**Total: 50 partes** (16 + 4 + 14 + 13 + 3). Cenários: **51** com produto-quociente; **52** com modular; **53** com os dois.

Blocos "Questões do PISM" (só para dar o tamanho; o estudo das questões vem depois): 69 oficiais válidas. No ritmo da Física (5 a 6 por bloco, algumas sobras para as partes), seriam cerca de **11 blocos**: Conjuntos e números 1, Álgebra 1, Funções 5, Geometria plana 3, Trigonometria 1. Se o capítulo for o "Álgebra" do AE (Álgebra + Funções), são 36 oficiais e 6 blocos.

### 2.6 Função modular: os dois cenários

| | Sem modular (recomendado) | Com modular |
|---|---|---|
| Partes | 50 (51 com produto-quociente) | 52 (53), depois de Função quadrática, como no AE |
| Divisão | — | `funcao-modular` · 1 de 2: Módulo de um número; Gráfico da função modular (974 / 2) · 2 de 2: Equações modulares; Inequações modulares (1 201 / 4) |
| Fonte do conteúdo | — | **não há na apostila do PISM I.** Sairia da teoria da EsPCEx (a que o AE usa, nível militar) ou do Aprofundamento (5.4, 8 blocos, 3 151 palavras) |
| Questões | — | 0 oficiais do PISM I; Modelo da EsPCEx ou do Aprofundamento |
| A favor | segue o programa do Módulo I e a apostila do curso; mesma lógica que tirou composta e logaritmos; menos ~40 min de vídeo | a escola costuma dar no 1º ano; o AE já tem a unidade |
| Contra | o aluno do AE que usar os slides não acha modular | contraria o programa e a regra "o conteúdo sai da apostila do curso"; tempo de aula para algo que a prova não cobra |

**Recomendação: sem modular.** O AE pode continuar com a unidade (a escola dá); se um dia for preciso, os 2 slides podem ser feitos como material do Aprofundamento, sem entrar na sequência do PISM I.

### 2.7 Onde a proposta diverge do cronograma atual (34 → 50)
| Subcapítulo | Cronograma | Proposta | Motivo |
|---|--:|--:|---|
| Conjuntos + Intervalos | 2 (juntos) | 3 + 1 | 5 578 palavras; entram vazio/universo, conjunto das partes, eixo real; Intervalos separado e depois dos reais |
| Conjuntos numéricos | 1 | 2 | 2 525 palavras, 6 blocos |
| Operações | 1 | 3 | 3 119 palavras, 8 blocos; entram potência de expoente inteiro, notação científica, raiz enésima, expoente racional e real |
| Razão e proporção | 2 | 5 | o maior subcapítulo (5 986 palavras, 13 exemplos); entram velocidade e densidade e grandeza produto (o descritor .08) e divisão proporcional |
| Porcentagem | 1 | 2 | entram lucro e prejuízo e câmbio |
| Inequações | 1 | 2 | entra "inequações e gráficos" |
| Conceito de função | 2 | 4 | 5 096 palavras, 12 figuras; entram plano cartesiano, construção e reconhecimento de gráficos e zeros (descritor .07, o 2º mais cobrado) |
| Função afim | 2 | 4 | 5 027 palavras; entram taxa de variação (.04), retas paralelas (.09) e imposto por faixas (.11) |
| Função quadrática | 2 | 4 (5) | 4 533 palavras, 12 figuras; o assunto mais cobrado (13 oficiais) |
| Função exponencial | 1 | 2 | entram definição, comparação, mudança de variável e inequações exponenciais; 9 oficiais |
| Triângulos | 1 | 2 | entram propriedades do isósceles e do retângulo e pontos notáveis |
| Semelhança | 1 | 2 | 6 exemplos; descritor .14 (o mais cobrado) |
| Pitágoras | 1 | 2 | 6 exemplos; entra triângulo qualquer |
| Circunferência | 1 | 2 | entram posições relativas e ângulos na circunferência |
| Triângulo retângulo | 2 | 3 | entra relações entre seno, cosseno e tangente; 974 palavras e 3 exemplos só em problemas |
| Modular, composta, logaritmos, f. logarítmica | 6 | 0 | fora do Módulo I (composta e logaritmos: dono, 05/12; modular: decisão pendente) |
| Ângulos, Eq. 2º grau, Polígonos, Quadriláteros, Áreas | 1, 2, 1, 1, 2 | iguais | mesmo número; Áreas e Eq. 2º grau com divisão nova |

**Se o dono quiser menos partes**, os candidatos (por estarem além do programa e não terem oficial do PISM I) são: Razão e proporção 4 de 5 sem a divisão proporcional (−1, juntando regra de três simples à parte 3 ou 5), Circunferência sem posições relativas e ângulos na circunferência (−1), Operações sem notação científica e expoente real (−1), Porcentagem 2 sem câmbio (não muda o número). Isso daria 47. Cortar contraria a regra "conteúdo completo".
**Se quiser mais folga onde a prova pesa:** Áreas (9 oficiais, descritor .15 com 18 citações) pode ir para 3 partes (~970 palavras cada: unidades/retângulo/triângulo · trapézio/polígonos regulares/círculo · setor/razão/compostas); Porcentagem 2 de 2 (1 531 palavras) e Intervalos (1 529) estão no limite.

### 2.8 Outros pontos achados
- **Tempo disponível:** PISM I online 2027, Matemática às segundas, 1 h, de 07/06 a 06/12/2027: **27 encontros** (Teia, decisão de 06/11/2026). 50 partes de 20 min dão ~16,7 h; os blocos do PISM (69 oficiais a ~4 min com resolução) ~4,6 h. Total ~21 h de 27 h: cabe, com ~6 h para exercícios. Com produto-quociente e modular, ~22 h.
- **Oficiais com problema** (`raio-x-provas.md`): MAT-0046 (2023, função afim) **anulada**; MAT-0023 (2026, função quadrática) com **gabarito alterado pelo Quarks**; MAT-0035 (2024, polígonos) com **duas respostas aceitas**. Mesmo caso da Física (FIS-0269 e FIS-0242).
- **7 oficiais de assuntos fora do Módulo I de hoje** (5 de logaritmos, 1 de PG em 2021, 1 de sistemas de medidas em 2023): pela decisão de 18/10/2026 (cada questão vale pelo módulo do edital atual), ficam fora dos blocos do PISM I. A de km² e hectare cabe como questão de parte em "Unidades de área", se o dono quiser.
- **`plano.md` desatualizado:** a tabela de subcapítulos e o "Fora do programa" ainda descrevem a versão de 12/10/2026 (ex.: diz que lucro e prejuízo, divisão proporcional, posições relativas e pontos notáveis ficaram fora, mas a teoria de 08/11/2026 tem todos). Só a seção "Decisões do dono" (08/11) está certa.
- **Questões Modelo:** com a regra nova (05/12/2026), as questões das partes podem vir do banco mesmo fora da apostila. Há muitas Modelo de Matemática do PISM I (lotes da Teoria do Portal: de 7 em Triângulos a 247 em Conceito de função; mais os `pism1-matematica-sala-c*` "Modelo Livros", 426 questões). Triângulos, Razão e proporção e Porcentagem têm poucas: usar lote próximo (IF/CMJF), anotado nas notas.
- **AE com nomes de unidade diferentes do sistema:** "Operações, potências e radicais" (AE) × "Operações e expressões numéricas" (apostila e sistema); "Conjuntos e intervalos" (AE) junta dois subcapítulos do sistema.

---

## 3. Decisões do dono

| # | Decisão | Recomendação |
|---|---|---|
| 1 | **Função modular** nos slides do PISM I | **Não incluir** (50 partes). Fica no AE para a escola. Cenários no item 2.6 |
| 2 | **Inequação-produto e quociente** (as 4 oficiais de Inequações; está na trilha mat-20 e no Portal; não está na apostila do curso) | **Incluir 1 parte** em Função quadrática ("Inequações do 2º grau; Inequações produto e quociente", e Otimização vira a última parte), com o texto do Aprofundamento (4.8) cortado no nível da prova; de preferência, acrescentar antes um bloco na apostila do PISM I (3.3 ou 2.6), para a regra "conteúdo sai da apostila" continuar valendo |
| 3 | **Número de partes** | **50** (51 com o item 2), pela régua da Física e do IF. Alternativas: 47 (cortes do item 2.7) ou 51 com Áreas em 3 |
| 4 | **Capítulos** | **Os 5 da apostila e do sistema**, na ordem do AE: Conjuntos e números → Álgebra → Funções → Geometria plana → Trigonometria. Blocos do PISM ficam do tamanho certo e batem com o Banco de questões. Alternativa: os 4 volumes do AE (Álgebra com as funções, bloco de 36 oficiais) |
| 5 | **Intervalos** | **Separar de Conjuntos** e pôr logo depois de Conjuntos numéricos (como a apostila e a trilha), apesar de o AE juntar com Conjuntos e pôr antes. Os `sub` viram `conjuntos` e `intervalos` |
| 6 | **Ordem** | **A do AE** nos outros pontos: Operações antes de Razão; Quadriláteros antes de Áreas; Trigonometria no fim, depois de Pitágoras e Semelhança. Dentro de cada subcapítulo, a ordem dos blocos da apostila |
| 7 | **Excessos da apostila** (lucro e prejuízo, câmbio, divisão proporcional, notação científica, conjunto das partes, pontos notáveis, posições relativas e ângulos na circunferência, inequações exponenciais) | **Manter** (conteúdo completo; já contados nas 50) |
| 8 | **Oficiais com problema** | MAT-0046 (anulada) **sai**; MAT-0035 (duas respostas aceitas) **fica com duplo gabarito explicado**; MAT-0023 (gabarito alterado pelo Quarks) **fica, com nota** explicando a troca. Mesmo critério da Física (05/12/2026) |
| 9 | **Nome do subcapítulo 1.7 na capa** | Usar o do sistema, "Operações e expressões numéricas" |
| 10 | **Cronograma** | Depois das decisões: atualizar `cronograma.json` (50 partes e ~11 blocos) e criar `planejamento/questoes-pism1-matematica.md` (ou uma seção no `questoes-pism1.md`) com blocos e sobras, como na Física |
