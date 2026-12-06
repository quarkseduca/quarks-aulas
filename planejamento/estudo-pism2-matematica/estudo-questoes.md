# Matemática do PISM II · estudo das questões oficiais (06/12/2026)

- **Data:** 06/12/2026. Estudo só de leitura: nenhuma parte criada, `cronograma.json` sem mudança, nada gravado no sistema.
- **Fontes lidas:**
  - `quarks-cerebro/apostilas/questoes/oficiais/pism2/<ano>/dia1-matematica.md` (2016 a 2026) e as provas do PISM I e do PISM III, para achar o Módulo II que caiu nelas (campo `Módulo:`);
  - `apostilas/programas/matematica-pism.txt`, págs. 110 a 113 (Módulo II, descritores PISM2-MAT.01 a .15);
  - `apostilas/raio-x-provas.md` (seção PISM II · Matemática);
  - `apostilas/pism2/matematica/cap01` a `cap07` (só os títulos dos blocos, para saber o que a apostila ensina) e `portal/QUESTOES-PROBLEMA.md`;
  - os lotes Modelo em `apostilas/questoes/modelos/` (pism2, ae-portal, pism1, if e os do fundamental) e as gêmeas em `questoes/gemeas/pism2/matematica/`;
  - `quarks-aulas/planejamento/cronograma.json` (`pism2/matematica`: 4 capítulos, 27 partes, nenhum bloco) e `planejamento/questoes-pism2.md` (formato dos blocos da Física).
- **Sistema:** a cópia do Banco de questões lida hoje às 17h24 pela rota `importar.php?a=ler` (59 421 questões; 20 526 de Matemática), a mesma da sincronização dos lotes. Nenhuma escrita.
- **Contas:** 38 respostas conferidas em Python (31 objetivas e 7 discursivas), em `/tmp/claude-0/s/833791140277/scratchpad/mat2/contas.py`.

## Resumo em 10 linhas
1. Do Módulo II há **78 oficiais**: 76 na prova do PISM II (2016 a 2026) e 2 na prova do PISM I, que no banco têm a fonte "PISM II (prova do PISM I)": MAT-0060 (PG, 2021) e MAT-0045 (unidades, 2023). A prova do PISM III **não traz** nenhuma do Módulo II de Matemática. A prova do PISM II traz ainda MAT-0177 (2021 q14), que é do Módulo I e já está no estudo do PISM I.
2. Cada ano tem 7 questões: 5 objetivas e 2 discursivas (55 e 22 ao todo). O nível médio é 3,2.
3. **Peso por capítulo do cronograma:**
   - Geometria espacial: 25 (com a anulada);
   - Números e álgebra: 21;
   - Trigonometria: 17;
   - Estatística: 15.

   Os subcapítulos mais cobrados são Média, moda e mediana (12, todo ano), PG (10), Identidades e equações (9), PA (8) e Geometria de posição (6).
4. **Sem nenhuma oficial:** Juros simples, Ciclo trigonométrico (só como parte de outras questões) e Medidas de dispersão. A dispersão é o único descritor do programa que nunca caiu.
5. **Com problema:**
   - MAT-0174 (2021) foi anulada: a conta dá √6/3, e nenhuma alternativa tem esse valor;
   - MAT-0098 (2024) teve duas respostas aceitas (C ou D);
   - MAT-0176 (2021) teve duas respostas aceitas (B ou D, que são o mesmo conjunto);
   - MAT-0204 (2019) traz um quadro de potências errado na prova, e a nota já está no banco;
   - MAT-0231 (2018) tem um índice errado na resposta oficial, já anotado.

   As outras 38 contas conferidas em Python batem com os gabaritos.
6. **Fora da apostila do PISM II:**
   - MAT-0251 (2016, arco duplo) e o item c de MAT-0247 (2017, seno da soma): a apostila e o programa não têm esses assuntos;
   - MAT-0192 (2020, secções de um octaedro): só raciocínio, sem fórmula nova.
7. **Questões que juntam dois capítulos:**
   - MAT-0068 (PA com o seno de um arco) vai para a Trigonometria;
   - MAT-0250 (PG com área e volume da esfera) vai para a Geometria espacial, porque o cronograma ensina Sequências antes.
8. Proposta: **11 blocos "Questões do PISM"** com 64 oficiais:
   - Números e álgebra 3;
   - Trigonometria 2;
   - Geometria espacial 4;
   - Estatística 2.

   Sobram 11 oficiais para as partes, e 3 ficam fora (a anulada e as duas de arco).
9. **Modelo PISM II** (sem gêmeas, sem as de exercícios em sala): de 70 a 130 por subcapítulo na maioria. O aperto está em:
   - **Geometria de posição:** 10;
   - **Juros simples:** 19, só do portal;
   - **Ciclo trigonométrico:** 19, só do portal;
   - **Medidas de dispersão:** 44, das quais 24 estão com a fonte errada.

   Esses quatro não têm os lotes n1 e n2.
10. Falhas no banco (só listadas, seção 5):
    - 24 Modelo estão com a fonte "Modelo PISM";
    - 2 questões de probabilidade estão como Modelo PISM II;
    - 140 Modelo PISM II de Áreas planas foram feitas com a teoria do PISM I;
    - 110 Modelo PISM II são de assuntos que a apostila não ensina (arco duplo, soma de arcos, função tangente, tempo, sistema monetário);
    - MAT-0131 está no subcapítulo errado.

## 1. Todas as oficiais do Módulo II (76 + 2)

Legenda:
- Sist. = Sistemas de medidas; PA e PG = progressões; Jur. = Juros compostos;
- Lei = Lei dos senos e dos cossenos; Fun. = Funções trigonométricas; Id. = Identidades e equações;
- Pos. = Geometria de posição; Pri. = Prismas; Pir. = Pirâmides; Cil. = Cilindro; Cone; Esf. = Esfera; Sól. = Sólidos inscritos e circunscritos;
- Gráf. = Gráficos e tabelas; Méd. = Média, moda e mediana.

Classificação é a do cérebro (igual à do banco). "d" marca a discursiva (mat-a1 e mat-a2). Em 2016 as objetivas são q06 a q10; nos outros anos, q11 a q15.

| Ano | Nº | Código | Subcap. › subcap. 2 | Gab. | Nív. | Fig./recurso | Observação |
|---|---|---|---|---|---|---|---|
| 2016 | q06 | MAT-0249 | Méd. › Média aritmética | A | 3 | gráfico | média, moda e mediana do dólar |
| 2016 | q07 | MAT-0250 | PG › Termo geral | D | 3 | — | **precisa da esfera** (y, A, V em PG) |
| 2016 | q08 | MAT-0251 | Id. › Arco duplo | B | 4 | — | **tg 2x: fora da apostila** |
| 2016 | q09 | MAT-0252 | PA › Soma | C | 4 | figura | tapete de quadrados concêntricos |
| 2016 | q10 | MAT-0253 | Cone › Volume | D | 3 | — | cones equiláteros, área dobrada |
| 2016 | d | MAT-0254 | Lei › Lei dos senos | — | 3 | — | |
| 2016 | d | MAT-0255 | Pir. › Elementos | — | 4 | figura | |
| 2017 | q11 | MAT-0242 | Pri. › Cubo e paralelepípedo | D | 4 | figura | quebra-cabeça 5×5×5 pintado |
| 2017 | q12 | MAT-0243 | PG › Soma finita | E | 4 | contexto | calculadora com teclas A e B |
| 2017 | q13 | MAT-0244 | Méd. › Média | A | 2 | tabela | três dietas |
| 2017 | q14 | MAT-0245 | Pos. › Planificações | A | 2 | figura (5 nas alternativas) | vírus icosaédrico |
| 2017 | q15 | MAT-0246 | Méd. › Mediana | C | 2 | tabela | alturas dos atletas |
| 2017 | d | MAT-0247 | Id. › Adição de arcos | — | 3 | figura, interdisciplinar | lei da refração + **seno da soma (item c, fora da apostila)**; 233 palavras |
| 2017 | d | MAT-0248 | Pri. › Cubo e paralelepípedo | — | 4 | contexto | |
| 2018 | q11 | MAT-0225 | Méd. › Mediana | D | 2 | tabela | horas na internet |
| 2018 | q12 | MAT-0226 | Id. › Equações | A | 3 | — | 2.º grau em sen x |
| 2018 | q13 | MAT-0227 | PG › Termo geral | E | 3 | figura | floco de Koch (3·4⁶) |
| 2018 | q14 | MAT-0228 | PG › Termo geral | C | 2 | — | aₙ = (−1)ⁿ |
| 2018 | q15 | MAT-0229 | Pos. › Planificações | A | 2 | figura (5 nas alternativas) | |
| 2018 | d | MAT-0230 | Sól. › Combinação | — | 4 | figura, contexto | globo de neve (π = 3); 161 palavras |
| 2018 | d | MAT-0231 | PG › Soma finita | — | 4 | — | resposta oficial com a₅ no lugar de a₆ (já anotado) |
| 2019 | q11 | MAT-0198 | Id. › Inequações | E | 3 | gráfico | cos x > √3/2 lido no gráfico |
| 2019 | q12 | MAT-0199 | Méd. › Mediana | C | 3 | tabela | acima da média e da mediana |
| 2019 | q13 | MAT-0200 | PA › Soma | B | 3 | tabela | 10ª posição da 101ª linha; 161 palavras |
| 2019 | q14 | MAT-0201 | Lei › Lei dos senos | D | 4 | figura | terreno com 30°, 45° e 60° |
| 2019 | q15 | MAT-0202 | Pos. › Planificações | A | 3 | figura | vértices pela planificação |
| 2019 | d | MAT-0203 | Cone › Volume | — | 3 | figura | molde do cone e tg 30° |
| 2019 | d | MAT-0204 | Jur. › Montante | — | 3 | tabela | **quadro de potências errado na prova** (nota no banco) |
| 2020 | q11 | MAT-0191 | Méd. › Mediana | D | 3 | gráfico | |
| 2020 | q12 | MAT-0192 | Pos. › Secções planas | E | 4 | figura | **secções do octaedro: a apostila não ensina** |
| 2020 | q13 | MAT-0193 | Pos. › Euler | C | 3 | — | V = 8, T = 4Q |
| 2020 | q14 | MAT-0194 | PG › Termo geral | C | 3 | — | 81, …, 24, 16 |
| 2020 | q15 | MAT-0195 | Pos. › Planificações | B | 3 | figura | aresta do cubo montado |
| 2020 | d | MAT-0196 | Pir. › Volume | — | 4 | contexto | folhas de 10 × 23 cm |
| 2020 | d | MAT-0197 | Id. › Relação fundamental | — | 3 | figura | |
| 2021 | q11 | MAT-0174 | Pir. › Volume | **anulada** | 4 | — | soma = √6/3; nenhuma alternativa |
| 2021 | q12 | MAT-0175 | PA › Soma | E | 3 | — | S₁₀ e S₁₁₋₂₀ |
| 2021 | q13 | MAT-0176 | Id. › Equações | D (B aceita) | 3 | — | sen x = cos x |
| 2021 | q15 | MAT-0178 | PG › Termo geral | B | 4 | contexto | tonel de vinho (aproximação dada) |
| 2021 | d | MAT-0179 | Esf. › Secção plana | — | 2 | — | |
| 2021 | d | MAT-0180 | Méd. › Média | — | 3 | contexto | |
| 2022 | q11 | MAT-0136 | Méd. › Mediana | C | 2 | contexto | idades do vôlei |
| 2022 | q12 | MAT-0137 | PG › Soma finita | C | 3 | contexto | voltas 5% mais rápidas (0,95¹⁰ = 0,6) |
| 2022 | q13 | MAT-0138 | Id. › Equações | B | 3 | — | cos(x + π/2) = 1 |
| 2022 | q14 | MAT-0139 | Pir. › Área | D | 3 | contexto | miniatura de Gizé |
| 2022 | q15 | MAT-0140 | Id. › Relação fundamental | A | 3 | — | sequência tg, sen, 1 − cos² |
| 2022 | d | MAT-0141 | PA › Soma | — | 3 | contexto | poço de petróleo (a₁ = 11 m) |
| 2022 | d | MAT-0142 | Esf. › Área | — | 4 | contexto | |
| 2023 | q11 | MAT-0129 | PA › Soma | A | 3 | — | r = 5% de a₁ |
| 2023 | q12 | MAT-0130 | Méd. › Mediana | C | 3 | tabela (figura) | relatório com idade apagada |
| 2023 | q13 | MAT-0131 | Fun. › Função cosseno | A | 2 | figura | cossenos de arcos **no ciclo** (alternativa B "c < b < e < b" repete o b: conferir no PDF) |
| 2023 | q14 | MAT-0132 | Jur. › Montante | D | 3 | contexto | depósitos com o 3.º faltando |
| 2023 | q15 | MAT-0133 | Cil. › Área | C | 3 | figura | porta giratória (π = 3,1) |
| 2023 | d | MAT-0134 | Sól. › Combinação | — | 3 | figura, contexto | caixa para duas esferas |
| 2023 | d | MAT-0135 | Gráf. › Colunas | — | 2 | gráfico | 217 palavras |
| 2024 | q11 | MAT-0098 | Lei › Lei dos cossenos | D (C aceita) | 3 | figura | porta a 120° (√3 = 1,7) |
| 2024 | q12 | MAT-0099 | PG › Termo geral | A | 3 | — | a₁ = q, a₁₅ = 2 |
| 2024 | q13 | MAT-0100 | Pir. › Área | C | 4 | contexto | dois tetraedros colados |
| 2024 | q14 | MAT-0101 | Id. › Relação fundamental | A | 2 | — | sen α = 3/4 no 2.º quadrante |
| 2024 | q15 | MAT-0102 | PA › Soma | B | 3 | contexto | viagens de aplicativo |
| 2024 | d | MAT-0103 | Méd. › Média ponderada | — | 4 | gráfico | renda das metrópoles |
| 2024 | d | MAT-0104 | Sól. › Combinação | — | 3 | — | |
| 2025 | q11 | MAT-0077 | Gráf. › Colunas | C | 3 | gráfico | crescimento relativo (PNAD); 128 palavras |
| 2025 | q12 | MAT-0078 | Cone › Volume | E | 3 | figura | coador pela metade da altura (π = 3) |
| 2025 | q13 | MAT-0079 | Fun. › Fenômenos periódicos | B | 3 | tabela | preço do café |
| 2025 | q14 | MAT-0080 | Esf. › Área | D | 4 | figura | zona esférica (fórmula dada) |
| 2025 | q15 | MAT-0081 | Méd. › Mediana | A | 3 | gráfico | cartões amarelos |
| 2025 | d | MAT-0082 | PA › Soma | — | 3 | figura | sequência 1, 4, 5, 8, 9… |
| 2025 | d | MAT-0083 | Lei › Lei dos cossenos | — | 4 | figura | **usa PG** (áreas em PG de razão 2) |
| 2026 | q11 | MAT-0063 | Méd. › Média ponderada | B | 3 | gráfico | |
| 2026 | q12 | MAT-0064 | Fun. › Fenômenos periódicos | E | 4 | gráfico, interdisciplinar | progesterona; 207 palavras |
| 2026 | q13 | MAT-0065 | Cone › Volume | C | 3 | contexto | areia em barris |
| 2026 | q14 | MAT-0066 | Pri. › Cubo e paralelepípedo | C | 4 | figura | bloco de 18 cubos pintado |
| 2026 | q15 | MAT-0067 | Gráf. › Setores | C | 3 | gráfico (2) | |
| 2026 | d | MAT-0068 | PA › Termo geral | — | 4 | — | **item b: sen a₆₆ (ciclo trigonométrico)** |
| 2026 | d | MAT-0069 | Lei › Lei dos senos | — | 4 | figura, contexto | drone e rampa de 15° |
| PISM I 2021 | q15 | MAT-0060 | PG › Soma finita | E | 4 | contexto | corrente de *fake news*; fonte "PISM II (prova do PISM I)" |
| PISM I 2023 | q14 | MAT-0045 | Sist. › Conversão | B | 3 | contexto | 10 800 km² em campos de futebol; fonte "PISM II (prova do PISM I)" |

Os 78 códigos estão no banco com a fonte, o ano e o gabarito iguais aos do cérebro. MAT-0177 ("PISM I (prova do PISM II)", 2021 q14) fica fora deste estudo.

## 2. Raio-x da banca

### 2.1 Por capítulo do cronograma e por ano (78)

| Capítulo | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | PISM I | Total |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Números e álgebra | 2 | 1 | 3 | 2 | 1 | 2 | 2 | 2 | 2 | 1 | 1 | 2 | 21 |
| Trigonometria | 2 | 1 | 1 | 2 | 1 | 1 | 2 | 1 | 2 | 2 | 2 | · | 17 |
| Geometria espacial | 2 | 3 | 2 | 2 | 4 | 2 | 2 | 2 | 2 | 2 | 2 | · | 25 |
| Estatística | 1 | 2 | 1 | 1 | 1 | 1 | 1 | 2 | 1 | 2 | 2 | · | 15 |

As 25 da Geometria espacial incluem a anulada. Com os remanejamentos da seção 3 (MAT-0068 para a Trigonometria, MAT-0250 para a Geometria espacial), os capítulos ficam com 19, 18, 26 e 15.

### 2.2 Por subcapítulo do cronograma

| Cap. | Subcapítulo (partes no cronograma) | Oficiais | Discursivas | Observação |
|---|---|--:|--:|---|
| 1 | Sistemas de medidas (2) | 1 | 0 | só MAT-0045, da prova do PISM I |
| 1 | Progressão aritmética (2) | 8 | 3 | quase tudo é soma dos termos |
| 1 | Progressão geométrica (2) | 10 | 1 | inclui MAT-0060 e MAT-0250 |
| 1 | Juros simples (1) | 0 | 0 | |
| 1 | Juros compostos (2) | 2 | 1 | |
| 2 | Lei dos senos e dos cossenos (2) | 5 | 3 | caiu em 2024, 2025 e 2026 |
| 2 | Ciclo trigonométrico (1) | 0 | 0 | aparece dentro de MAT-0131 e MAT-0068 |
| 2 | Funções trigonométricas (2) | 3 | 0 | só a partir de 2023: o assunto está crescendo |
| 2 | Identidades e equações (1) | 9 | 2 | 2 fora da apostila (arco duplo e soma de arcos) |
| 3 | Geometria de posição e planificações (1) | 6 | 0 | 4 planificações, 1 Euler, 1 secção; nenhuma desde 2021 |
| 3 | Prismas (2) | 3 | 1 | |
| 3 | Pirâmides (1) | 5 | 2 | 1 anulada |
| 3 | Cilindro (1) | 1 | 0 | |
| 3 | Cone (1) | 4 | 1 | |
| 3 | Esfera (1) | 3 | 2 | |
| 3 | Sólidos inscritos e circunscritos (1) | 3 | 3 | só discursivas |
| 4 | Gráficos e tabelas (2) | 3 | 1 | |
| 4 | Média, moda e mediana (1) | 12 | 2 | caiu em todos os 11 anos; mediana em 7 |
| 4 | Medidas de dispersão (1) | 0 | 0 | descritor PISM2-MAT.13 nunca cobrado |

### 2.3 Temas que se repetem
- **Média, moda e mediana com tabela ou gráfico** (12 em 11 anos), quase sempre "ordene" ou "quantos ficaram acima".
- **Soma da PA em contexto** (7): tapete, linhas de números, poço, viagens.
- **PG com contexto de crescimento ou de redução** (fractal, tonel, voltas 5% mais rápidas, *fake news*).
- **Equações trigonométricas elementares** com a solução geral em 2kπ (4).
- **Volume do cone** (4), com cone semelhante (coador) ou comparação com cilindro (barris).
- **Planificações** com as alternativas em figura (4, de 2017 a 2020).
- **Fenômenos periódicos** com modelagem a + b·sen(cx + d) (2025 e 2026).

### 2.4 Estilo da banca
- Objetivas com 57 palavras em média; discursivas com 99. Contexto do dia a dia em 37 de 77 (48%). Figura em 25, gráfico em 10, tabela em 7.
- Sem calculadora: o enunciado dá a aproximação (π = 3, π = 3,1, √3 = 1,7, 0,95¹⁰ = 0,6, quadro de potências) e só usa ângulos notáveis.
- Discursivas em dois itens (A e B), e às vezes três. Elas são de Números e álgebra (5), Geometria espacial (9), Trigonometria (5) e Estatística (3). Nenhuma de Funções trigonométricas nem de Gráficos objetivos.
- Mistura de capítulos: PA com seno, PG com esfera, Lei dos cossenos com PG, refração com seno da soma.

### 2.5 Armadilhas típicas (tiradas das alternativas erradas)
- Confundir média com mediana, ou pegar o valor menos frequente como moda.
- Esquecer o 1/3 do cone ou da pirâmide, usar o diâmetro como raio, esquecer que o raio também cai à metade num cone semelhante.
- Dividir por 3 em vez de √3; trocar 2kπ por kπ, ou dar só a solução da 1.ª volta.
- Pegar um resultado intermediário (a soma até o penúltimo termo, os depósitos sem o último).

### 2.6 O que isso pede dos slides
- Uma tela "como a banca cobra" em Média, moda e mediana, PA, PG e Cone. Uma frase-armadilha em cada exemplo, como na Matemática do PISM I.
- O molde de discursiva em Sequências, Trigonometria (Lei dos senos e dos cossenos) e Geometria espacial (Sólidos combinados).
- Funções trigonométricas com modelagem de fenômeno periódico (é o que caiu em 2025 e 2026).

## 3. Blocos "Questões do PISM" (proposta)

Regras usadas:
- de 5 a 6 questões por bloco, como na Física do PISM II;
- cada questão vem depois do último subcapítulo que ela usa;
- as questões com problema seguem o tratamento das da Física: sobra com nota ou duplo gabarito explicado;
- nenhuma questão se repete entre blocos e partes.

### Capítulo 1 · Números e álgebra: 3 blocos (17 de 19)
- **Parte 1 de 3:** MAT-0252 (2016 q09), MAT-0200 (2019 q13), MAT-0175 (2021 q12), MAT-0141 (2022 d), MAT-0129 (2023 q11), MAT-0102 (2024 q15). Todas de PA.
- **Parte 2 de 3:** MAT-0082 (2025 d, PA), MAT-0243 (2017 q12), MAT-0227 (2018 q13), MAT-0228 (2018 q14), MAT-0231 (2018 d), MAT-0194 (2020 q14).
- **Parte 3 de 3:** MAT-0060 (prova do PISM I 2021 q15; no slide, "PISM I 2021 · Módulo II"), MAT-0178 (2021 q15), MAT-0137 (2022 q12), MAT-0099 (2024 q12), MAT-0132 (2023 q14, juros compostos).
- **Sobras para as partes:**
  - MAT-0045 (Sistemas de medidas, Parte 2, Conversão de unidades);
  - MAT-0204 (Juros compostos, Parte 1, Montante), com nota sobre o quadro errado da prova, como a FIS-0321 na Física.

### Capítulo 2 · Trigonometria: 2 blocos (12 de 18)
- **Parte 1 de 2:** MAT-0254 (2016 d), MAT-0201 (2019 q14), MAT-0098 (2024 q11, duplo gabarito D e C explicado), MAT-0083 (2025 d), MAT-0079 (2025 q13), MAT-0064 (2026 q12).
- **Parte 2 de 2:** MAT-0069 (2026 d), MAT-0226 (2018 q12), MAT-0197 (2020 d), MAT-0176 (2021 q13; B e D são o mesmo conjunto, explicado), MAT-0138 (2022 q13), MAT-0140 (2022 q15).
- **Sobras para as partes:**
  - MAT-0068 (2026 d, item b com sen a₆₆) e MAT-0131 (2023 q13) no **Ciclo trigonométrico**, que não tem nenhuma oficial própria;
  - MAT-0198 (2019 q11) em Funções trigonométricas, Parte 1 (gráfico do cosseno com uma reta);
  - MAT-0101 (2024 q14) em Identidades e equações (relação fundamental).
- **Fora:** MAT-0251 (arco duplo) e MAT-0247 (o item c pede o seno da soma). Nenhum dos dois assuntos está na apostila nem no programa (decisão 2).

### Capítulo 3 · Geometria espacial: 4 blocos (23 de 26)
- **Parte 1 de 4:** MAT-0229 (2018 q15), MAT-0202 (2019 q15), MAT-0192 (2020 q12, com nota: raciocínio de contagem de arestas cortadas, sem fórmula nova), MAT-0195 (2020 q15), MAT-0242 (2017 q11), MAT-0248 (2017 d).
- **Parte 2 de 4:** MAT-0066 (2026 q14), MAT-0255 (2016 d), MAT-0196 (2020 d), MAT-0139 (2022 q14), MAT-0100 (2024 q13), MAT-0133 (2023 q15).
- **Parte 3 de 4:** MAT-0253 (2016 q10), MAT-0203 (2019 d), MAT-0078 (2025 q12), MAT-0065 (2026 q13), MAT-0179 (2021 d), MAT-0080 (2025 q14).
- **Parte 4 de 4:** MAT-0142 (2022 d), MAT-0250 (2016 q07, PG com esfera), MAT-0230 (2018 d), MAT-0134 (2023 d), MAT-0104 (2024 d). Tem 4 discursivas, porque Sólidos combinados só caiu como discursiva.
- **Sobras para as partes:** MAT-0245 (2017 q14) e MAT-0193 (2020 q13), as duas na Geometria de posição, que tem só 10 Modelo PISM II.
- **Fora:** MAT-0174 (anulada).

### Capítulo 4 · Estatística: 2 blocos (12 de 15)
- **Parte 1 de 2:** MAT-0135 (2023 d), MAT-0067 (2026 q15), MAT-0249 (2016 q06), MAT-0225 (2018 q11), MAT-0199 (2019 q12), MAT-0180 (2021 d).
- **Parte 2 de 2:** MAT-0191 (2020 q11), MAT-0136 (2022 q11), MAT-0130 (2023 q12), MAT-0103 (2024 d), MAT-0081 (2025 q15), MAT-0063 (2026 q11).
- **Sobras para as partes:**
  - MAT-0077 (2025 q11) em Gráficos e tabelas, Parte 1;
  - MAT-0244 (2017 q13) e MAT-0246 (2017 q15) em Média, moda e mediana.
- Medidas de dispersão não tem oficial: a parte usa só Modelo.

**Totais:** 11 blocos com 64 oficiais, 11 sobras e 3 fora. A soma dá 78.

### 3.1 Modelo por subcapítulo (sem gêmeas)

As contagens são da cópia do banco, cruzada com os lotes do cérebro. As colunas são:
- **PISM II:** fonte Modelo PISM II nos lotes `modelos/pism2` (base, n1, n2), com as 24 de fonte "Modelo PISM" e as 19 que estão nos lotes do PISM I. Entre parênteses, quantas são de assuntos que a apostila não ensina.
- **Portal:** lotes `modelos/ae-portal/pism2`.
- **Sala:** exercícios em sala do livro (`pism2-matematica-sala-*`, fonte Modelo Livros).
- **Outras:** Modelo do 6.º ao 8.º ano, Modelo CMJF e Modelo Livros de outros lotes.
- As gêmeas ficam fora: as 278 da pasta `gemeas/pism2/matematica` (fonte Modelo Livros) e as Gêmea EFOMM e Gêmea IF.

| Subcapítulo | PISM II (fora) | Portal | Sala | Modelo IF | Outras | Avaliação |
|---|--:|--:|--:|--:|--:|---|
| Sistemas de medidas | 129 (41) | 0 | 0 | 15 (Unidades de medida) | 402 | folgado; não usar Tempo e Sistema monetário |
| Progressão aritmética | 90 | 4 | 16 | 10 | 0 | folgado |
| Progressão geométrica | 120 | 7 | 18 | 0 | 0 | folgado |
| **Juros simples** | **0** | 19 | 4 | 30 (Porcentagem e juros simples) | 0 | **só portal**; completar com IF e sala |
| Juros compostos | 70 | 20 | 5 | 0 | 0 | folgado |
| Lei dos senos e dos cossenos | 70 | 20 | 8 | 0 | 0 | folgado |
| **Ciclo trigonométrico** | **0** | 19 | 15 | 10 | 0 | **só portal**; 1 parte com 4 tópicos: completar com sala, IF e as 2 sobras |
| Funções trigonométricas | 110 (20) | 16 | 17 | 0 | 13 | folgado; não usar Função tangente |
| Identidades e equações | 130 (46) | 2 | 15 | 10 | 40 | folgado; não usar Arco duplo e Adição de arcos |
| **Geometria de posição** | **10** | 0 | 7 | 0 | 174 | **apertado**; 8 de planificação e 2 de Euler; as "outras" são do fundamental; usar as 2 sobras |
| Prismas | 110 (20) | 2 | 12 | 4 | 113 | folgado |
| Pirâmides | 110 | 20 | 3 | 0 | 4 | folgado |
| Cilindro | 70 | 19 | 4 | 0 | 1 | folgado |
| Cone | 70 | 19 | 4 | 0 | 4 | folgado |
| Esfera | 90 | 18 | 3 | 0 | 2 | folgado |
| Sólidos inscritos e circunscritos | 90 | 13 | 2 | 0 | 6 | folgado |
| Gráficos e tabelas | 130 | 2 | 1 | 35 (Estatística) | 221 | folgado |
| Média, moda e mediana | 108 | 0 | 5 | 2 | 48 | folgado |
| **Medidas de dispersão** | **24** | 20 | 0 | 0 | 0 | 44 ao todo; as 24 do lote estão com fonte "Modelo PISM" (falha 1) |

Os subtópicos "fora" são de assuntos que a apostila do PISM II não ensina:
- Tempo 21 e Sistema monetário 20, em Sistemas de medidas;
- Função tangente 20;
- Arco duplo 23 e Adição e subtração de arcos 23;
- Figuras planas e sólidos 20, em Prismas.

Pelo título dos blocos, a apostila ensina a tangente só como "Tangente de um arco", no Ciclo. As Inequações trigonométricas (24) ficam como **usáveis** só quando se leem no gráfico (como MAT-0198).

Com 2 a 4 questões por parte, todos os subcapítulos têm Modelo suficiente, menos os quatro marcados. Neles a parte usa as Modelo do portal, as de sala e as sobras, com nota (regra do dono, 05/12/2026).

## 4. Gabaritos conferidos com conta (Python, 06/12/2026)
- **Objetivas (31), todas batem:**
  - MAT-0250, 0251, 0252, 0253, 0243, 0244, 0246, 0225, 0227, 0199, 0200;
  - MAT-0193, 0194, 0175, 0178, 0136, 0137, 0139, 0129, 0132, 0133;
  - MAT-0098 (90 ou 86,7: as duas aceitas vêm da mesma conta), 0099, 0100, 0101, 0102, 0078, 0079, 0080, 0065, 0064.
- **Discursivas (7), todas batem com a resposta oficial:**
  - MAT-0141: a₁ = 11 m;
  - MAT-0103: 14% e 12,8 milhões;
  - MAT-0083: L = 2ℓ e DE = ℓ√3;
  - MAT-0068: sen a₆₆ = −√2/2;
  - MAT-0069: h = 100√6/3 ≈ 81,6 m;
  - MAT-0196: V = 400 cm³;
  - MAT-0203: r = 5 e h = 5√3.
- **Anulada:** MAT-0174 dá √6/3 ≈ 0,82 cm. A alternativa C traz √6, sem o /3.
- **Não conferidas por conta** (leitura de figura ou de gráfico): as planificações, MAT-0242, MAT-0066, MAT-0131, MAT-0191, MAT-0081, MAT-0063, MAT-0077, MAT-0067, MAT-0130 e as outras discursivas de geometria.

## 5. Falhas encontradas (não corrigidas: estudo só de leitura)
1. **MAT-17479 a MAT-17502** (24 questões, lote `pism2-matematica-medidas-de-dispersao-n1-a`) estão com a fonte "Modelo PISM" no banco e no lote. A fonte certa é "Modelo PISM II". É a mesma falha das 80 de Física corrigidas em 06/12.
2. **MAT-12002 e MAT-12007** são de probabilidade e estão no lote `medidas-de-tendencia-central-n2-b` com a fonte Modelo PISM II. A probabilidade não é do Módulo II. Elas já foram reclassificadas em 16/11 (`portal/QUESTOES-PROBLEMA.md`), mas seguem no lote e com essa fonte. Não usar.
3. **140 Modelo PISM II de Geometria plana › Áreas** (lotes `pism2-matematica-areas-n1` a `n3`) foram feitas com a teoria do PISM I (5.7 Áreas). O descritor PISM2-MAT.09 é do Módulo II, mas o cronograma e a apostila do PISM II não têm esse subcapítulo. Ou entram como sobra em Sistemas de medidas (áreas), ou ficam fora (decisão 4).
4. **110 Modelo PISM II de assuntos que a apostila não ensina:** Arco duplo, Adição e subtração de arcos, Função tangente, Tempo e Sistema monetário. Não servem para os slides enquanto a apostila não tiver esses assuntos.
5. **MAT-0131** (2023 q13) está em Funções trigonométricas › Função cosseno, mas é uma questão do ciclo (comparar cossenos de arcos marcados no ciclo). O lugar certo é Ciclo trigonométrico › Seno e cosseno no ciclo. A alternativa B ("c < b < e < b") repete o b: conferir no PDF se é assim na prova.
6. **Ciclo trigonométrico, Juros simples e Geometria de posição** não têm os lotes n1 e n2 de Modelo PISM II, que os outros subcapítulos têm. A Geometria de posição tem só o lote base, com 10 questões.
7. **Nomes de subtópico** nas oficiais e nos lotes que não existem na apostila nem no cronograma:
   - "Secções planas de poliedros" (MAT-0192);
   - "Elementos" (MAT-0255);
   - "Combinação de sólidos" (MAT-0230, 0134, 0104; na apostila é "Volumes de sólidos combinados");
   - "Planificações" (na apostila, "Poliedros e planificações de poliedros").
8. **`apostilas/pism2/matematica/portal/QUESTOES-PROBLEMA.md`** diz que falta regravar MAT-0204. Mas o banco já tem a nota ("Atenção (erro da prova)…") e a questão está revisada. O texto do arquivo está desatualizado.

## 6. Decisões do dono (cada uma com recomendação)
1. **Blocos:** 11 blocos com 64 oficiais (Números e álgebra 3, Trigonometria 2, Geometria espacial 4, Estatística 2) e 11 sobras nas partes (recomendado).
2. **MAT-0251 (arco duplo) e MAT-0247 (seno da soma):** recomendo deixar fora, porque a apostila e o programa não têm esses assuntos. A outra opção é pôr as duas no bloco com a fórmula nas notas e a marca "além da apostila".
3. **Questões com problema:**
   - MAT-0174 fica fora;
   - MAT-0098 e MAT-0176 entram com o duplo gabarito explicado;
   - MAT-0204 entra como sobra com nota sobre o quadro;
   - MAT-0192 entra no bloco com nota;
   - MAT-0231 entra com a nota que já existe

   (recomendado).
4. **As 140 Modelo de Áreas planas (Modelo PISM II):** fora dos slides, porque não há subcapítulo para elas (recomendado). Se o dono quiser, algumas podem entrar como sobra em Sistemas de medidas (Comprimento, área e volume).
5. **Subcapítulos com poucas Modelo** (Ciclo trigonométrico, Juros simples, Geometria de posição, Medidas de dispersão): completar com o portal, os exercícios em sala, Modelo IF e as sobras oficiais, com nota. A regra do dono de 05/12/2026 já cobre isso.
6. **Falhas 1 e 5 no banco** (fonte "Modelo PISM" de 24 questões; MAT-0131 para Ciclo trigonométrico): corrigir antes de criar as partes (recomendado; precisa de "pode corrigir").
