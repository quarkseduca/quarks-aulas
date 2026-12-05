# Estudo · Questões de Matemática do PISM I para os slides

Data: 05/12/2026. Só estudo: nada foi criado nos repositórios, nada gravado no sistema.

**Regra das questões, mudada pelo dono em 05/12/2026** (`quarks-aulas/CLAUDE.md` e `quarks-cerebro/CLAUDE.md`): as questões dos slides **não precisam mais estar na apostila**. Podem ser oficiais ou Modelo do banco, do curso (na falta, de um lote próximo, com nota). Gêmeas continuam proibidas e nenhuma questão se repete entre partes e blocos. Por isso este estudo **não confere** a apostila publicada e escolhe as Modelo pelos lotes e pelo banco.

**Fontes lidas:**
- As 11 provas em `quarks-cerebro/apostilas/questoes/oficiais/pism1/<ano>/dia1-matematica.md` (2016 a 2026) e as duas questões com `Módulo: PISM I` de outras provas (`oficiais/pism2/2021/dia1-matematica.md` q14 e `oficiais/pism3/2021/dia1-matematica.md` mat-a4).
- O raio-x (`apostilas/raio-x-provas.md`, seção "PISM I · Matemática", gerado em 18/10/2026).
- `apostilas/pism1/matematica/plano.md` e os capítulos `cap01` a `cap05`. A teoria não traz lista de questões nem códigos MAT-.
- Da Teoria do Portal: `apostilas/pism1/matematica/portal/CRONOGRAMA.md` (decisão 2: o que a prova cobrou fora do Módulo I) e `ACHADOS.md` (problemas nas oficiais).
- A ordem do AE (`apostilas/ae/pism1/matematica/ordem.md`) e o cronograma dos slides (`quarks-aulas/planejamento/cronograma.json`, `pism1/matematica`).
- Os lotes Modelo: `questoes/modelos/pism1/matematica/` (base, n1 a n4, sala), `questoes/modelos/ae-portal/pism1/matematica/` e `questoes/gemeas/pism1/matematica/` (gêmeas dos exercícios em sala).
- `decisoes/registro.md` (02/11 e 12/11/2026), `pendencias.md` e `analises/2026-10-19-limpeza-banco/`.

**Sistema (só leitura):** três rotas GET documentadas em `contratos/importacao-banco.md`: `importar.php?a=conteudos`, `a=ler` (o banco inteiro: 54.204 questões, 20.526 de Matemática) e `a=repetidas&parecidas=1&disciplina=Matemática` (351 pares parecidos). Nenhuma escrita.

## Resumo em 10 linhas

1. **São 77 oficiais na prova do PISM I** (7 por ano: 5 objetivas e 2 discursivas), mais **2 do Módulo I em outras provas**: MAT-0177 (prova do PISM II 2021, triângulo retângulo) e MAT-0213 (prova do PISM III 2021, soma e produto). Total do Módulo I: 79.
2. **7 das 77 são de assuntos que hoje não são do Módulo I.** No banco elas já têm outra fonte: 5 de logaritmo ("PISM III (prova do PISM I)": MAT-0127, 0105, 0111, 0086, 0051), a PG MAT-0060 e a de unidades MAT-0045 ("PISM II (prova do PISM I)"). Com a fonte "PISM I" ficam 70.
3. **Por capítulo do cronograma:** Conjuntos e números 9 · Álgebra (com as funções) 43, das quais 5 de logaritmo e 1 de PG · Geometria plana 20 · Trigonometria 5. **Função quadrática (13), exponencial (9) e áreas (9)** somam 31 de 77. A quadrática caiu em todos os 11 anos.
4. **Anulada:** MAT-0046 (2023 q15, função por partes). **Com problema no gabarito:** MAT-0023 (2026 q12: a UFJF deu B, a conta dá A, o sistema marca A\*; pendência aberta) e MAT-0035 (2024 q11: a UFJF aceitou B ou C). **Erratas da resposta oficial** (discursivas; a questão está boa): MAT-0076, MAT-0034 e MAT-0047.
5. **Códigos:** os 79 estão no banco, com ano e gabarito iguais aos do cérebro. Nenhum foi apagado, nenhum tem cópia antiga "PISM" (a limpeza de 19/10/2026 só mexeu na Física) e nenhum aparece nos pares parecidos. Nenhum está revisado. **Não existem gêmeas de oficial PISM I de Matemática:** as 270 gêmeas de Matemática (MAT-13314 a MAT-13583) são todas "Gêmea IF".
6. **Estilo:** 52 palavras em média nas objetivas e 104 nas discursivas; contexto do dia a dia em 34 de 77. Figura ou gráfico em 35, e duas questões trazem 5 gráficos nas alternativas. Contas sem calculadora, π = 3 (às vezes 3,14), √3 = 1,7, ângulos notáveis (com uma exceção: 40° com valor dado). **As discursivas são de funções (afim e quadrática em contexto: custo, lucro, tanques, estacionamento) e de geometria (áreas, semelhança, trigonometria).**
7. **Choques entre o cronograma, a apostila e a prova:**
   - O cronograma dos slides segue o AE e tem **Função modular, Função composta e inversa, Logaritmos e Função logarítmica** (6 partes), que a apostila do PISM I não ensina: foram para o Aprofundamento ou para o PISM III.
   - As 4 oficiais de **Inequações** são de produto e quociente, que a apostila deixou fora; a Teoria do Portal pôs esse assunto em mat-20.
8. **Blocos propostos:** Conjuntos e números 1 · Álgebra 5 (mais 1 de logaritmos, se o dono mantiver) · Geometria plana 3 · Trigonometria 1. São 10 ou 11 arquivos, com 4 a 6 questões, e entram 53 oficiais (58 com o bloco de logaritmos). Sobram 18 oficiais para as partes (lista na seção 3).
9. **A Função afim não tem nenhuma objetiva válida** (as 5 válidas são discursivas, e a objetiva é a anulada). O bloco dela é só de discursivas, e as partes usam Modelo.
10. **Modelo PISM I:** há de 40 a 291 por subcapítulo nos assuntos centrais, todas no banco com a fonte certa. **Ficam curtos: Razão e proporção (6 AE), Porcentagem (1 AE), Triângulos (19 AE) e Ângulos e paralelismo (14 AE).** Nesses, a saída são as Modelo Livros dos exercícios em sala ou as Modelo IF. Modular e Composta têm só 20 cada (AE); Logaritmos e Função logarítmica têm o lote base, que no banco está como "Modelo PISM III".

## 1. Todas as oficiais de Matemática do PISM I (77 + 2)

Legenda: Conj. = Conjuntos e números, Álg. = Álgebra, Fun. = Funções (no cronograma dos slides, Funções está dentro de Álgebra), Geo. = Geometria plana, Trig. = Trigonometria. Classificação = a do cérebro (igual à do banco). Nível = 1 a 5. Fig. = figura, gráfico ou tabela no enunciado ou nas alternativas. Em 2016 as objetivas são q06 a q10; nos outros anos, q11 a q15. As discursivas são mat-a1 e mat-a2.

| Ano | Nº | Código | Capítulo › subcapítulo › subcap. 2 | Gab. | Tipo | Nível | Fig. | Observação |
|---|---|---|---|---|---|---|---|---|
| 2016 | q06 | MAT-0122 | Álg. › Inequações › Sistemas de inequações | D | obj. | 3 | — | inequação dupla + **quociente** |
| 2016 | q07 | MAT-0123 | Fun. › Função quadrática › Vértice, máximo e mínimo | D | obj. | 3 | — | máximo 2 em x = 3, raiz 0 → f(5) |
| 2016 | q08 | MAT-0124 | Geo. › Quadriláteros › Trapézios | E | obj. | 4 | — | trapézio isósceles 60°/120°, diagonal ⟂ lado |
| 2016 | q09 | MAT-0125 | Geo. › Áreas › Áreas de figuras compostas | B | obj. | 3 | figura | retângulo com pontos médios |
| 2016 | q10 | MAT-0126 | Conj. › Conjuntos › Diagramas de Venn e contagem | A | obj. | 3 | — | 3 pacotes de viagem (3 conjuntos) |
| 2016 | mat-a1 | MAT-0127 | Fun. › Função logarítmica › Gráfico | (disc.) | disc. | 3 | gráfico | **logaritmo**: no banco "PISM III (prova do PISM I)" |
| 2016 | mat-a2 | MAT-0128 | Geo. › Polígonos › Inscritos e circunscritos | (disc.) | disc. | 3 | figura | hexágono regular: perímetro, área, diagonais, círculos inscrito e circunscrito |
| 2017 | q11 | MAT-0105 | Fun. › Logaritmos › Propriedades operatórias | C | obj. | 3 | — | **logaritmo** (PISM III no banco) |
| 2017 | q12 | MAT-0106 | Fun. › Função exponencial › Equações exponenciais | B | obj. | 3 | — | bases 25 e 125 → equação do 2º grau |
| 2017 | q13 | MAT-0107 | Fun. › Função quadrática › Vértice, máximo e mínimo | E | obj. | 2 | — | "é correto afirmar" sobre y = −x² + 3x − 1 |
| 2017 | q14 | MAT-0108 | Geo. › Áreas › Áreas de figuras compostas | D | obj. | 3 | figura | piso da sala a R$ 48/m² |
| 2017 | q15 | MAT-0109 | Fun. › Conceito de função › Domínio, contradomínio e imagem | C | obj. | 2 | — | f(x) − 1 = 0 sem raiz; **uma alternativa com log₁₀ x** |
| 2017 | mat-a1 | MAT-0110 | Geo. › Teorema de Pitágoras › Relações métricas | (disc.) | disc. | 4 | figura | triângulo inscrito na semicircunferência; π = 3; item b é área (círculo) |
| 2017 | mat-a2 | MAT-0111 | Fun. › Função logarítmica › Aplicações | (disc.) | disc. | 3 | — | juros compostos com log (PISM III no banco) |
| 2018 | q11 | MAT-0091 | Álg. › Equações do 2º grau › Discriminante | D | obj. | 2 | — | "é correto afirmar" sobre 2x² + x − 1 = 0 |
| 2018 | q12 | MAT-0092 | Álg. › Inequações › Produto e quociente | E | obj. | 4 | — | f(x) > g(x) com quociente |
| 2018 | q13 | MAT-0093 | Fun. › Função exponencial › Equações exponenciais | C | obj. | 4 | — | população 101 → 181 → … (troca de variável) |
| 2018 | q14 | MAT-0094 | Geo. › Teorema de Pitágoras › Diagonal do quadrado | A | obj. | 2 | figura | lado, diagonal e área; só se resolve com a figura |
| 2018 | q15 | MAT-0095 | Fun. › Conceito de função › Crescimento e sinal | B | obj. | 3 | — | função crescente em ℝ; **alternativa com −e^(−x)** (precisa da exponencial) |
| 2018 | mat-a1 | MAT-0096 | Fun. › Função quadrática › Vértice, máximo e mínimo | (disc.) | disc. | 3 | — | custo e lucro máximo |
| 2018 | mat-a2 | MAT-0097 | Geo. › Semelhança e Tales › Semelhança de triângulos | (disc.) | disc. | 4 | figura | mapa de ruas da UFJF (Tales/semelhança) |
| 2019 | q11 | MAT-0084 | Fun. › Função quadrática › Estudo do sinal | B | obj. | 2 | — | inequação do 2º grau, produto dos inteiros negativos |
| 2019 | q12 | MAT-0085 | Fun. › Conceito de função › Leitura de gráficos | E | obj. | 3 | gráfico | f: [−3, 8] → [−2, 7] |
| 2019 | q13 | MAT-0086 | Fun. › Função logarítmica › Gráfico | D | obj. | 3 | gráfico | **logaritmo** (PISM III no banco) |
| 2019 | q14 | MAT-0087 | Geo. › Semelhança e Tales › Semelhança de triângulos | C | obj. | 4 | figura | folha dobrada |
| 2019 | q15 | MAT-0088 | Geo. › Áreas › Áreas de figuras compostas | A | obj. | 4 | figura | radar: setores de coroa, π = 3 |
| 2019 | mat-a1 | MAT-0089 | Fun. › Função afim › Problemas e modelagem | (disc.) | disc. | 3 | figura (3) | torres de peças encaixadas; enunciado de 204 palavras |
| 2019 | mat-a2 | MAT-0090 | Geo. › Áreas › Áreas de quadriláteros | (disc.) | disc. | 3 | figura + tabela | show: setores, pessoas/m², arrecadação |
| 2020 | q11 | MAT-0070 | Conj. › Conjuntos › Operações com conjuntos | B | obj. | 3 | — | pares e múltiplos de 3 entre 10√2 e 20√3 |
| 2020 | q12 | MAT-0071 | Álg. › Inequações › Produto e quociente | D | obj. | 3 | gráfico | f · g > 0 lido nos gráficos |
| 2020 | q13 | MAT-0072 | Geo. › Áreas › Áreas de figuras compostas | B | obj. | 3 | figura | peça de dominó: fração pintada |
| 2020 | q14 | MAT-0073 | Trig. › Triângulo retângulo › Ângulos notáveis | C | obj. | 3 | figura | três triângulos retângulos encadeados |
| 2020 | q15 | MAT-0074 | Fun. › Função exponencial › Equações exponenciais | E | obj. | 3 | — | duas colônias de bactérias |
| 2020 | mat-a1 | MAT-0075 | Fun. › Função afim › Problemas e modelagem | (disc.) | disc. | 2 | — | tanques V₁ = 3t + 13 e V₂ |
| 2020 | mat-a2 | MAT-0076 | Fun. › Função quadrática › Zeros | (disc.) | disc. | 4 | gráfico | eixos em km; **errata da resposta da UFJF** (cm² × km²) |
| 2021 | q11 | MAT-0056 | Geo. › Teorema de Pitágoras › Relações métricas | A | obj. | 2 | — | altura do 6-8-10 |
| 2021 | q12 | MAT-0057 | Geo. › Circunferência e círculo › Ângulos na circunferência | B | obj. | 3 | — | triângulo inscrito no diâmetro (90°); a apostila não ensina, o Portal ensina |
| 2021 | q13 | MAT-0058 | Conj. › Conjuntos › Operações com conjuntos | D | obj. | 2 | — | "agente especial", X − Y; 122 palavras |
| 2021 | q14 | MAT-0059 | Álg. › Inequações › Produto e quociente | D | obj. | 3 | — | x(x − 1)(x + 1) > 0 |
| 2021 | q15 | MAT-0060 | Sequências › Progressão geométrica › Soma da PG | E | obj. | 4 | — | corrente de fake news; **PG** (no banco "PISM II (prova do PISM I)") |
| 2021 | mat-a1 | MAT-0061 | Fun. › Função quadrática › Vértice, máximo e mínimo | (disc.) | disc. | 4 | — | glicemia por duas sentenças quadráticas |
| 2021 | mat-a2 | MAT-0062 | Conj. › Conjuntos numéricos › Racionais e dízimas | (disc.) | disc. | 2 | — | 0,2323… em fração (10 palavras) |
| 2022 | q11 | MAT-0049 | Conj. › Intervalos › Operações com intervalos | A | obj. | 2 | — | inteiros de (A ∩ B) − C |
| 2022 | q12 | MAT-0050 | Conj. › Operações e expressões › Potenciação | D | obj. | 3 | — | 0,0625^(−0,25) e 81^0,5 |
| 2022 | q13 | MAT-0051 | Fun. › Função logarítmica › Aplicações | E | obj. | 3 | — | escala Richter; **logaritmo** (PISM III no banco) |
| 2022 | q14 | MAT-0052 | Fun. › Função quadrática › Estudo do sinal | A | obj. | 4 | — | família f_a com parâmetro |
| 2022 | q15 | MAT-0053 | Fun. › Função exponencial › Equações exponenciais | B | obj. | 3 | — | (5^x)^(x − 12) = 25^32 |
| 2022 | mat-a1 | MAT-0054 | Geo. › Áreas › Áreas de quadriláteros | (disc.) | disc. | 3 | — | trapézio retângulo de 4.000 m² → perímetro (Pitágoras) |
| 2022 | mat-a2 | MAT-0055 | Fun. › Função exponencial › Crescimento e decaimento | (disc.) | disc. | 3 | — | M(t) = c · 4^(−0,125t), meia-vida |
| 2023 | q11 | MAT-0042 | Geo. › Áreas › Área do círculo e partes | C | obj. | 2 | — | pizzas quadrada × redonda; **π = 3,14** |
| 2023 | q12 | MAT-0043 | Fun. › Função quadrática › Estudo do sinal | B | obj. | 3 | — | temperatura abaixo de 0 °C (diferença das raízes) |
| 2023 | q13 | MAT-0044 | Fun. › Função exponencial › Equações exponenciais | D | obj. | 4 | — | duas colônias que se igualam |
| 2023 | q14 | MAT-0045 | Conj. › Sistemas de medidas › Conversão de unidades | B | obj. | 3 | — | 10.800 km² em campos de futebol; **no banco "PISM II (prova do PISM I)"** |
| 2023 | q15 | MAT-0046 | Fun. › Função afim › Definida por partes | **anulada** | obj. | 3 | — | anulada pela banca (motivo não publicado) |
| 2023 | mat-a1 | MAT-0047 | Geo. › Semelhança e Tales › Semelhança de triângulos | (disc.) | disc. | 3 | — | trapézio prolongado; **D e E trocados no esboço oficial** (a medida não muda) |
| 2023 | mat-a2 | MAT-0048 | Trig. › Triângulo retângulo › Altura e distância | (disc.) | disc. | 3 | figura | drone a 30°, 30√3 m |
| 2024 | q11 | MAT-0035 | Geo. › Polígonos › Polígonos regulares | C | obj. | 4 | figura | ladrilho hexagonal; **a UFJF aceitou B ou C** (a resolução no banco já diz) |
| 2024 | q12 | MAT-0036 | Conj. › Conjuntos numéricos › Reais e reta | A | obj. | 3 | figura | sinal de m · n − p pela reta |
| 2024 | q13 | MAT-0037 | Fun. › Função exponencial › Equações exponenciais | C | obj. | 2 | — | massas de dois materiais |
| 2024 | q14 | MAT-0038 | Fun. › Função quadrática › Vértice, máximo e mínimo | D | obj. | 3 | gráfico | levantamento no vôlei |
| 2024 | q15 | MAT-0039 | Geo. › Semelhança e Tales › Semelhança de triângulos | B | obj. | 4 | figura | retângulo inscrito, diagonal 10 |
| 2024 | mat-a1 | MAT-0040 | Fun. › Função afim › Coeficientes | (disc.) | disc. | 3 | gráfico | duas retas f e g |
| 2024 | mat-a2 | MAT-0041 | Trig. › Triângulo retângulo › Altura e distância | (disc.) | disc. | 3 | figura | esteira a 30° e 40° (**40° com valor aproximado dado**) |
| 2025 | q11 | MAT-0028 | Conj. › Conjuntos numéricos › Reais e reta | B | obj. | 2 | 5 retas | ordenar π, 3 e 3,2 (as figuras das alternativas estão em `oficiais/pism1/2025/figuras/`) |
| 2025 | q12 | MAT-0029 | Fun. › Função quadrática › Zeros | C | obj. | 2 | — | r₁/r₂ de x² + 2x − 24 |
| 2025 | q13 | MAT-0030 | Trig. › Triângulo retângulo › Seno, cosseno, tangente | D | obj. | 3 | — | catetos x − 2 e x + 2, hipotenusa √58 |
| 2025 | q14 | MAT-0031 | Fun. › Função exponencial › Potências e propriedades | A | obj. | 3 | — | expressão com 2^a (fatorar) |
| 2025 | q15 | MAT-0032 | Fun. › Função quadrática › Otimização | D | obj. | 4 | — | piscina retangular no triângulo |
| 2025 | mat-a1 | MAT-0033 | Geo. › Áreas › Figuras compostas | (disc.) | disc. | 3 | figura | hexágono com furo na placa circular; π = 3, √3 = 1,7 |
| 2025 | mat-a2 | MAT-0034 | Fun. › Função afim › Definida por partes | (disc.) | disc. | 3 | — | estacionamento; **resposta da UFJF diz "Antônio" no item c** (é Bernardo) |
| 2026 | q11 | MAT-0021 | Fun. › Conceito de função › Domínio e imagem | B | obj. | 3 | — | imagem de função por partes (afim + quadrática) |
| 2026 | q12 | MAT-0023 | Fun. › Função quadrática › Estudo do sinal | **A\*** | obj. | 3 | gráfico | **UFJF publicou B; a conta dá A** (sistema: "gabarito alterado pelo Quarks") |
| 2026 | q13 | MAT-0026 | Fun. › Função exponencial › Crescimento e decaimento | D | obj. | 2 | gráfico | radioisótopo, leitura do gráfico |
| 2026 | q14 | MAT-0022 | Fun. › Função quadrática › Gráfico e concavidade | E | obj. | 3 | 5 gráficos | escolher a parábola |
| 2026 | q15 | MAT-0027 | Geo. › Áreas › Áreas de quadriláteros | C | obj. | 3 | figura | Centro Histórico de Juiz de Fora (trapézio retângulo) |
| 2026 | mat-a1 | MAT-0025 | Fun. › Função afim › Modelagem | (disc.) | disc. | 3 | gráfico | brigadeiros: custo, receita, lucro |
| 2026 | mat-a2 | MAT-0024 | Trig. › Triângulo retângulo › Seno, cosseno, tangente | (disc.) | disc. | 3 | figura | muros na malha, sen α = 0,8 |

**Do Módulo I em outras provas** (fonte no banco "PISM I (prova do PISM II)" e "PISM I (prova do PISM III)"):

| Ano | Prova e nº | Código | Classificação | Gab. | Tipo | Nível | Observação |
|---|---|---|---|---|---|---|---|
| 2021 | PISM II q14 | MAT-0177 | Trig. › Triângulo retângulo › Seno, cosseno, tangente | A | obj. | 4 | literal: AB = 20α/β com cos 55° = α e tg 58° = β; usa um triângulo isósceles |
| 2021 | PISM III mat-a4 | MAT-0213 | Álg. › Equações do 2º grau › Soma e produto | (disc.) | disc. | 3 | produto 12, menor soma → b = 13, c = 12 |

**Como os códigos foram conferidos (GET `a=ler`, 05/12/2026):**
- Os 79 códigos existem no banco, com fonte, ano e gabarito iguais aos dos arquivos do cérebro. A MAT-0046 está como anulada (gabarito vazio) e a MAT-0023 com A.
- Nenhuma está revisada (bloqueada).
- O GET `a=repetidas&parecidas=1&disciplina=Matemática` não traz nenhuma das 79 em par parecido.
- A limpeza R2 de 19/10/2026 não apagou nenhuma questão de Matemática.
- No banco há 70 com fonte "PISM I", 5 com "PISM III (prova do PISM I)", 2 com "PISM II (prova do PISM I)", 1 com "PISM I (prova do PISM II)" e 1 com "PISM I (prova do PISM III)".

## 2. Raio-x

### 2.1 Quantas por subcapítulo e por ano (77 da prova do PISM I)

| Capítulo (cronograma) › subcapítulo | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | Total | disc. |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Conj. › Conjuntos | 1 | · | · | · | 1 | 1 | · | · | · | · | · | **3** | · |
| Conj. › Intervalos | · | · | · | · | · | · | 1 | · | · | · | · | **1** | · |
| Conj. › Conjuntos numéricos | · | · | · | · | · | 1 | · | · | 1 | 1 | · | **3** | 1 |
| Conj. › Operações, potências e radicais | · | · | · | · | · | · | 1 | · | · | · | · | **1** | · |
| Conj. › Razão e proporção | · | · | · | · | · | · | · | · | · | · | · | **0** | · |
| Conj. › Porcentagem | · | · | · | · | · | · | · | · | · | · | · | **0** | · |
| Conj. › (Sistemas de medidas, fora do cronograma) | · | · | · | · | · | · | · | 1 | · | · | · | **1** | · |
| ***Conjuntos e números*** | 1 | · | · | · | 1 | 2 | 2 | 1 | 1 | 1 | · | ***9*** | 1 |
| Álg. › Equações do 2º grau | · | · | 1 | · | · | · | · | · | · | · | · | **1** | · |
| Álg. › Inequações | 1 | · | 1 | · | 1 | 1 | · | · | · | · | · | **4** | · |
| Álg. › Conceito de função | · | 1 | 1 | 1 | · | · | · | · | · | · | 1 | **4** | · |
| Álg. › Função afim | · | · | · | 1 | 1 | · | · | 1 | 1 | 1 | 1 | **6** | 5 |
| Álg. › Função quadrática | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 2 | 2 | **13** | 3 |
| Álg. › Função modular / composta e inversa | · | · | · | · | · | · | · | · | · | · | · | **0** | · |
| Álg. › Função exponencial | · | 1 | 1 | · | 1 | · | 2 | 1 | 1 | 1 | 1 | **9** | 1 |
| Álg. › Logaritmos + Função logarítmica | 1 | 2 | · | 1 | · | · | 1 | · | · | · | · | **5** | 2 |
| Álg. › (Progressão geométrica, fora do cronograma) | · | · | · | · | · | 1 | · | · | · | · | · | **1** | · |
| ***Álgebra (com funções)*** | 3 | 4 | 4 | 4 | 4 | 3 | 4 | 3 | 3 | 4 | 4 | ***43*** | 11 |
| Geo. › Ângulos e paralelismo | · | · | · | · | · | · | · | · | · | · | · | **0** | · |
| Geo. › Triângulos | · | · | · | · | · | · | · | · | · | · | · | **0** | · |
| Geo. › Semelhança e Tales | · | · | 1 | 1 | · | · | · | 1 | 1 | · | · | **4** | 2 |
| Geo. › Teorema de Pitágoras | · | 1 | 1 | · | · | 1 | · | · | · | · | · | **3** | 1 |
| Geo. › Polígonos | 1 | · | · | · | · | · | · | · | 1 | · | · | **2** | 1 |
| Geo. › Quadriláteros | 1 | · | · | · | · | · | · | · | · | · | · | **1** | · |
| Geo. › Circunferência e círculo | · | · | · | · | · | 1 | · | · | · | · | · | **1** | · |
| Geo. › Áreas | 1 | 1 | · | 2 | 1 | · | 1 | 1 | · | 1 | 1 | **9** | 4 |
| ***Geometria plana*** | 3 | 2 | 2 | 3 | 1 | 2 | 1 | 2 | 2 | 1 | 1 | ***20*** | 8 |
| Trig. › Triângulo retângulo | · | · | · | · | 1 | · | · | 1 | 1 | 1 | 1 | **5** | 3 |

Fora da tabela: MAT-0177 (Trigonometria, prova do PISM II) e MAT-0213 (Equações do 2º grau, prova do PISM III).

- **Cada prova:** 5 objetivas e 2 discursivas. As 22 discursivas ficam em Funções (11, com 5 da afim), Geometria plana (8) e Trigonometria (3); Conjuntos tem 1.
- **Os assuntos que mais caem:** Função quadrática 13 (todos os anos, 2 em 2025 e 2026), Função exponencial 9 e Áreas 9. Depois vêm Função afim 6 (todos os anos desde 2022, quase sempre como discursiva), Triângulo retângulo 5 (todos os anos desde 2023), Logaritmos 5 (o último em 2022), Inequações, Conceito de função e Semelhança, com 4 cada.
- **Tendência desde 2023:** quadrática, exponencial, afim (discursiva) e trigonometria todo ano. Logaritmo, PG e inequação produto/quociente pararam de cair (os últimos foram em 2022 e 2021).
- **Níveis** (raio-x): 15 de nível 2, 47 de nível 3 e 15 de nível 4 (média 3,0, mais alta que a da Física, que é 2,8). As de nível 4 se concentram em geometria (semelhança, trapézio, áreas compostas) e em quadrática ou exponencial com parâmetro.
- **Gabaritos das objetivas:** D 14, B 13, C 10, A 9, E 8 (e 1 anulada).
- **Descritores mais citados:** MAT.14 (triângulo retângulo, relações métricas, 21), MAT.07 (representações de funções, 20), MAT.15 (áreas, 18), MAT.06 (exponencial, 14). Todos os 15 descritores já caíram.

### 2.2 Temas que se repetem
- **Quadrática em contexto:** máximo ou mínimo (lucro 2018, vôlei 2024, piscina 2025, glicemia 2021), sinal e inequação do 2º grau (2019, 2022, 2023, 2026), escolher o gráfico (2026), razão das raízes (2025). "É correto afirmar" sobre uma parábola dada (2017).
- **Exponencial:** equação por igualdade de bases, muitas vezes caindo numa equação do 2º grau (2017, 2022); duas populações ou massas que se igualam (2020, 2023, 2024); decaimento e meia-vida (2022 disc., 2026 com gráfico); troca de variável (2018); propriedades de potência (2025).
- **Afim discursiva em contexto:** custo, receita e lucro (2026), tanques (2020), torres (2019), estacionamento por partes (2025), duas retas do gráfico (2024).
- **Funções por partes:** imagem de função por duas sentenças (2026 q11), glicemia (2021), estacionamento (2025), produção de grãos (2023, anulada).
- **Áreas compostas com π = 3:** setores de coroa (radar), peça de dominó, piso da sala, pizza (π = 3,14), hexágono com furo, Centro Histórico de Juiz de Fora (trapézio retângulo com Pitágoras).
- **Semelhança "escondida":** folha dobrada, retângulo inscrito no triângulo, trapézio prolongado, mapa de ruas.
- **Conjuntos:** diferença A − B com elementos dados por propriedade e extremos irracionais (10√2, 20√3); contagem com 3 conjuntos; inteiros de (A ∩ B) − C.
- **Trigonometria:** altura e distância a 30° (drone), malha com sen α = 0,8 (3-4-5), triângulos encadeados (2020), incógnita nos catetos (2025).

### 2.3 Estilo da banca
- **Tamanho:** objetivas com 53 palavras em média (mediana 33 no raio-x); discursivas com 104. Há objetivas de 14 a 17 palavras, só a conta (2017 q13, 2017 q15, 2018 q11, 2018 q15).
- **Contexto do dia a dia** em 34 de 77, com Juiz de Fora (Centro Histórico, UFJF), saúde, laboratório, esporte, comércio. Interdisciplinar em 4 (glicemia, Richter, microrganismos, desmatamento).
- **Gráfico ou figura** em 35 de 77. Em 2 questões as alternativas são figuras: as 5 parábolas de 2026 q14 e as 5 retas reais de 2025 q11. Em várias a questão só se resolve com a figura (MAT-0094, MAT-0039, MAT-0087).
- **Números:**
  - contas sem calculadora;
  - π = 3 dado (2017, 2019, 2025) e π = 3,14 uma vez (2023);
  - √3 = 1,7;
  - ângulos notáveis, com uma exceção: 40° em 2024 (valor aproximado dado);
  - expoentes decimais e negativos (0,0625^(−0,25), 4^(−0,125t));
  - uma resposta literal com letras (MAT-0177).
- **Formato das objetivas:**
  - conta direta na maioria;
  - "é correto afirmar" com cinco frases em 5 (2017 q13, 2018 q11, 2022 q12, 2022 q15, 2019 q12);
  - afirmativas I/II/III quase não aparecem.
- **Discursivas:** de 2 a 3 itens encadeados (A, B, C), quase sempre em contexto, pedindo a lei da função, o valor máximo ou o instante e a justificativa ("Justifique sua resposta" em 2026). Em geometria, pedem medidas que dependem umas das outras (lado → diagonal → área).

### 2.4 Armadilhas típicas (das 220 justificativas de alternativas erradas)
- Calcular a função só nas pontas do domínio e esquecer o vértice (imagem da quadrática e da função por partes).
- Responder a soma das raízes (−b/a) quando se pede a diferença; inverter a razão r₁/r₂ ou perder o sinal.
- Esquecer de descontar o tempo inicial (a temperatura volta a 0 °C "desde o início").
- Na exponencial, igualar o expoente a zero em vez de igualar as funções.
- Na área, confundir perímetro com área e comprimento com área do círculo (diâmetro no lugar do raio).
- Nos conjuntos, fazer a interseção e esquecer de tirar C; fazer a diferença na ordem trocada.
- No produto ou quociente, esquecer um fator que troca o sinal (x em x(x − 1)(x + 1)).
- Tratar π como igual a 3 na reta real (2025 q11: π ≈ 3 nas contas, mas π > 3).

### 2.5 O que isso pede dos slides
1. **Função quadrática é o centro da prova** (13 de 77, todos os anos). As duas partes do cronograma ficam apertadas: exemplos de leitura do gráfico (escolher a parábola), de vértice em contexto, de sinal e de inequação do 2º grau, e de imagem num domínio restrito (vértice dentro ou fora do intervalo).
2. **Função afim como discursiva de modelagem:** cada parte precisa de um exemplo completo em contexto (montar a lei, interpretar a e b, cruzar duas retas, lucro), escrito como resposta de prova, com justificativa.
3. **Funções por partes:** caem desde 2021. É preciso um exemplo de imagem de função por duas sentenças (afim + quadrática), com a bolinha cheia e a vazia.
4. **Exponencial:** igualdade de bases que vira equação do 2º grau, duas populações que se igualam e meia-vida pelo gráfico. Avisar que, quando as bases não se igualam, a ferramenta é o logaritmo (decisão do Portal).
5. **Inequação produto e quociente com quadro de sinais:** as 4 oficiais de Inequações exigem isso, e a apostila do PISM I não ensina. Sem uma tela de quadro de sinais, essas questões não se resolvem com o que o slide mostrou.
6. **Áreas compostas com π = 3 e √3 = 1,7:** cortar e somar, completar e subtrair, setores de coroa, hexágono como 6 triângulos equiláteros.
7. **Semelhança em figuras "disfarçadas"** (dobra, retângulo inscrito, prolongamento dos lados do trapézio), com a figura animada mostrando os dois triângulos.
8. **Trigonometria com valor aproximado dado** (sen α = 0,8; 40° com valor dado) e incógnita nos catetos, além dos notáveis.
9. **Conjuntos com extremos irracionais** (10√2 ≈ 14,1): ponte com a reta real e a comparação pelos quadrados.
10. **Leitura de gráfico em todo o capítulo de funções** (35 das 77 têm figura ou gráfico). O graficador da sala ajuda (botão "Gráficos").

## 3. Blocos "Questões do PISM" por capítulo e sobras para as partes

**Critério** (o mesmo da Física):
- só oficiais válidas, uma por tela;
- cada arquivo com cerca de 20 min: 5 a 6 objetivas, ou 3 a 4 objetivas mais 1 a 2 discursivas;
- pelo menos uma de cada subcapítulo que tem oficial, com as mais recentes e as mais típicas primeiro;
- questão que depende de um assunto posterior vai para o bloco, nunca para uma parte anterior a esse assunto;
- as sobras vão para as partes, sem repetir questão entre partes e blocos.

Fora de tudo: MAT-0046 (anulada). Em suspenso: MAT-0023 (decisão do dono, seção 4) e as 5 de logaritmo (dependem de o dono manter Logaritmos nos slides do PISM I).

### Conjuntos e números (9 oficiais; 8 do cronograma): **1 bloco**
| Bloco | Questões (ano) |
|---|---|
| Conjuntos e números · Questões do PISM | MAT-0028 (2025 q11), MAT-0036 (2024 q12), MAT-0049 (2022 q11), MAT-0050 (2022 q12), MAT-0058 (2021 q13), MAT-0070 (2020 q11) |

Sobras para as partes:
- **MAT-0126** (2016 q10, Venn com 3 conjuntos) vai para a parte 2 de "Conjuntos e intervalos", que tem o tópico de Venn.
- **MAT-0062** (2021, discursiva da dízima) vai para "Conjuntos numéricos".
- **MAT-0045** (2023 q14, km² em campos de futebol; no banco é PISM II): opcional em Áreas, que tem "unidades de área" no Portal, ou fica de fora.

Razão e proporção e Porcentagem não têm oficial.

### Álgebra, com as funções (36 válidas sem logaritmo e PG, mais MAT-0213): **5 blocos** (mais 1, se Logaritmos ficar)
| Bloco | Questões |
|---|---|
| Parte 1 de 5: equações, inequações e conceito de função | MAT-0091 (2018 q11), MAT-0122 (2016 q06), MAT-0059 (2021 q14), MAT-0071 (2020 q12), MAT-0095 (2018 q15), MAT-0021 (2026 q11) |
| Parte 2 de 5: função afim (discursivas) | MAT-0025 (2026, disc.), MAT-0034 (2025, disc.), MAT-0040 (2024, disc.), MAT-0075 (2020, disc.) |
| Parte 3 de 5: função quadrática I | MAT-0022 (2026 q14), MAT-0029 (2025 q12), MAT-0032 (2025 q15), MAT-0038 (2024 q14), MAT-0043 (2023 q12), MAT-0052 (2022 q14) |
| Parte 4 de 5: função quadrática II | MAT-0084 (2019 q11), MAT-0123 (2016 q07), MAT-0023 (2026 q12)\*, MAT-0096 (2018, disc.), MAT-0061 (2021, disc.) |
| Parte 5 de 5: função exponencial | MAT-0026 (2026 q13), MAT-0031 (2025 q14), MAT-0037 (2024 q13), MAT-0044 (2023 q13), MAT-0053 (2022 q15), MAT-0055 (2022, disc.) |
| (Parte 6 de 6: logaritmos, se ficar) | MAT-0105 (2017 q11), MAT-0086 (2019 q13), MAT-0051 (2022 q13), MAT-0127 (2016, disc.), MAT-0111 (2017, disc.) |

\*Se o dono não decidir a MAT-0023, a Parte 4 fica com MAT-0107 (2017 q13) no lugar dela.

Por que esta divisão:
- A MAT-0095 tem −e^(−x) nas alternativas e a MAT-0021 junta afim e quadrática. As duas precisam de assuntos que vêm depois do Conceito de função, por isso estão no bloco (fim do capítulo) e não nas partes.
- As 4 de Inequações precisam do quadro de sinais e, a MAT-0071 e a MAT-0059, de funções que vêm depois de Inequações no cronograma.

Sobras para as partes:
- **Equações do 2º grau:** MAT-0213 (prova do PISM III 2021, discursiva de soma e produto), para a parte 2.
- **Inequações:** MAT-0092 (2018, quociente). Só se a parte ensinar o quadro de sinais (seção 4).
- **Conceito de função:** MAT-0085 (2019, leitura de gráfico; ideal para a parte 2) e MAT-0109 (2017; uma alternativa tem log₁₀ x: dá para resolver sem saber log, mas é preciso uma nota).
- **Função afim:** MAT-0089 (2019, discursiva longa das torres).
- **Função quadrática:** MAT-0107 (2017) e MAT-0076 (2020, discursiva com errata na resposta oficial, que não muda a nossa).
- **Função exponencial:** MAT-0106 (2017), MAT-0093 (2018) e MAT-0074 (2020).
- **PG:** MAT-0060 (2021) fica fora (é do PISM II). Se o dono quiser, serve de exemplo de "multiplicar por 3 a cada dia" na exponencial.
- **Função modular e Função composta e inversa:** nenhuma oficial (as partes usam só Modelo, se ficarem).

Atenção: a Parte 2 tem 4 discursivas e passa um pouco de 20 min. A afim não tem objetiva válida, e é exatamente assim que a banca cobra esse assunto.

### Geometria plana (20): **3 blocos**
| Bloco | Questões |
|---|---|
| Parte 1 de 3: semelhança, Pitágoras e circunferência | MAT-0039 (2024 q15), MAT-0087 (2019 q14), MAT-0056 (2021 q11), MAT-0094 (2018 q14), MAT-0057 (2021 q12), MAT-0110 (2017, disc.) |
| Parte 2 de 3: polígonos, quadriláteros e áreas | MAT-0035 (2024 q11), MAT-0124 (2016 q08), MAT-0027 (2026 q15), MAT-0042 (2023 q11), MAT-0128 (2016, disc.) |
| Parte 3 de 3: áreas | MAT-0072 (2020 q13), MAT-0088 (2019 q15), MAT-0033 (2025, disc.), MAT-0054 (2022, disc.) |

Por que esta divisão:
- A MAT-0110 (o item b tem π) e a MAT-0128 (o item c tem os círculos inscrito e circunscrito) precisam de Circunferência, que vem depois de Pitágoras e de Polígonos no cronograma. Por isso estão no bloco.
- A MAT-0035 entra com as duas respostas aceitas pela UFJF (B ou C), como já está no banco.

Sobras para as partes:
- **Semelhança:** MAT-0097 (2018, disc., mapa de ruas) e MAT-0047 (2023, disc.; a figura da resposta oficial troca D e E).
- **Áreas:** MAT-0125 (2016), MAT-0108 (2017) e MAT-0090 (2019, disc. com tabela); MAT-0045 se o dono quiser.

Ângulos e paralelismo, Triângulos, Pitágoras, Polígonos, Quadriláteros e Circunferência ficam sem sobra: as partes usam Modelo.

### Trigonometria (5 + MAT-0177): **1 bloco**
| Bloco | Questões |
|---|---|
| Trigonometria · Questões do PISM | MAT-0030 (2025 q13), MAT-0073 (2020 q14), MAT-0177 (prova do PISM II 2021 q14, Módulo I), MAT-0024 (2026, disc.), MAT-0048 (2023, disc.) |

Sobra: **MAT-0041** (2024, disc., esteira a 30° e 40°), para a parte 2 "Problemas de altura e distância".

**Somando tudo:** 10 arquivos de bloco (11 com logaritmos). Entram 53 oficiais nos blocos (58 com logaritmos) e 18 vão para as sobras: MAT-0126, 0062, 0213, 0092, 0085, 0109, 0089, 0107, 0076, 0106, 0093, 0074, 0097, 0047, 0125, 0108, 0090 e 0041 (MAT-0045 é opcional). Fora: MAT-0046 (anulada) e MAT-0060 (PG).

### Modelo por subcapítulo e cobertura das partes

Colunas:
- "Base" é o lote de 10 a 30 feito para a apostila (`pism1-matematica-<sub>.md`).
- "n1 a n4" são os lotes grandes de 01 e 02/11/2026.
- "AE" são os de `ae-portal`: o cabeçalho diz "Gêmeas do portal do AE", mas a fonte é Modelo PISM I e nenhuma tem `Gêmea de` (não são gêmeas de oficial).
- "Sala" são os exercícios em sala do livro de base (fonte Modelo Livros); "Sala-gêmeas" são as 2 gêmeas de cada exercício em sala (também Modelo Livros).

Todos os códigos foram conferidos no banco (GET `a=ler`): 2.711 lidas nos lotes, todas no banco, com a fonte "Modelo PISM I", menos as Livros (Modelo Livros) e os lotes base de Logaritmos, Função logarítmica (Modelo PISM III), Progressão geométrica (PISM III) e Sistemas de medidas (PISM II). O banco tem mais 20 "Modelo PISM I" guardadas em pastas do PISM II e III: Triângulo retângulo MAT-3523 a 3532 e Equações do 2º grau MAT-3563 a 3572. **Nenhuma Modelo de Matemática do PISM I é gêmea de oficial.**

| Subcapítulo (cronograma) | Partes | Modelo PISM I: base / n1–n4 / AE | Total PISM I | Sala (+ gêmeas) | Oficiais nas sobras | Cobre 2–4 por parte? |
|---|--:|---|--:|--:|--:|---|
| Conjuntos e intervalos (Conjuntos + Intervalos) | 2 | 10+10 / 60+20+40 / 0 | 140 | 6 (+12) | 1 | sim |
| Conjuntos numéricos | 1 | 10 / 180 / 1 | 191 | 4 (+8) | 1 | sim |
| Operações, potências e radicais | 1 | 10 / 140 / 0 | 150 | 5 (+10) | 0 | sim |
| Razão e proporção | 2 | 0 / 0 / 6 | **6** | 23 (+46) | 0 | **apertado**: 6 AE + exercícios em sala (ou Modelo IF, lote `if-matematica-razao-e-proporcao`, 10) |
| Porcentagem | 1 | 0 / 0 / 1 | **1** | 19 (+38) | 0 | **só com** exercícios em sala ou Modelo IF (`if-matematica-porcentagem`, 10) |
| Equações do 2º grau | 2 | 10 / 140 / 3 (+10 em pasta do PISM III) | 163 | 0 | 1 | sim |
| Inequações | 1 | 10 / 80 / 6 | 96 | 1 (+2) | 1 | sim (**só 1º grau**: para produto e quociente, ver a seção 4) |
| Conceito de função | 2 | 25 / 200 / 0 | 225 | 22 (+44) | 2 | sim |
| Função afim | 2 | 20 / 140 / 1 | 161 | 11 (+22) | 1 | sim |
| Função quadrática | 2 | 30 / 140 / 0 | 170 | 13 (+26) | 2 | sim |
| Função modular | 2 | 0 / 0 / 20 | 20 | 0 | 0 | sim, mas só objetivas AE; não há teoria do PISM I |
| Função composta e inversa | 1 | 0 / 0 / 20 | 20 | 0 | 0 | idem |
| Função exponencial | 1 | 10 / 100 / 5 | 115 | 8 (+16) | 3 | sim |
| Logaritmos | 2 | (10 Modelo PISM III) / 0 / 1 | 1 | 0 | 0 | só com as Modelo PISM III ou PISM III do banco |
| Função logarítmica | 1 | (10 Modelo PISM III) / 0 / 3 | 3 | 0 | 0 | idem |
| Ângulos e paralelismo | 1 | 0 / 0 / 14 | 14 | 0 | 0 | sim (só AE; Modelo IF tem mais 19) |
| Triângulos | 1 | 0 / 0 / 19 | 19 | 7 (+14) | 0 | sim (só AE + sala; Modelo IF tem 10) |
| Semelhança e Tales | 1 | 10 / 100 / 2 | 112 | 5 (+10) | 2 | sim |
| Teorema de Pitágoras | 1 | 10 / 100 / 3 | 113 | 1 (+2) | 0 | sim |
| Polígonos | 1 | 10 / 120 / 0 | 130 | 2 (+4) | 0 | sim |
| Quadriláteros | 1 | 10 / 60 / 2 | 72 | 1 (+2) | 0 | sim |
| Circunferência e círculo | 1 | 10 / 100 / 3 | 113 | 2 (+4) | 0 | sim (**evitar Modelo de posições relativas e potência de ponto**, que estão fora da teoria) |
| Áreas | 2 | 10 / 140 / 0 | 150 | 2 (+4) | 3–4 | sim |
| Triângulo retângulo | 2 | 10 / 60 / 0 (+10 em pasta do PISM II) | 80 | 10 (+20) | 1 | sim |

**Conclusão:** nos assuntos centrais sobram Modelo PISM I (de 70 a 225 por subcapítulo), e dá para escolher as melhores por parte (de preferência as do lote base, que têm plano, erradas e figuras, e depois as n1 e n2). Ficam curtos:
- **Razão e proporção e Porcentagem:** quase sem Modelo PISM I.
- **Ângulos e paralelismo e Triângulos:** só AE.
- **Modular, Composta e os logaritmos:** fora da teoria do PISM I.

Os lotes n1 a n4 são "só desenvolvimento" (sem `--- erradas`): para a resolução do professor, o "por que cada alternativa está errada" terá de ser escrito na hora.

## 4. Problemas a decidir pelo dono (cada um com recomendação)

1. **Logaritmos, Função logarítmica, Função modular e Função composta e inversa no cronograma dos slides do PISM I** (6 partes, vindas da ordem do AE). A apostila do PISM I não tem teoria deles: modular e composta foram para o Aprofundamento, logaritmos para o PISM III (decisões de 08/11/2026). A regra diz que o conteúdo dos slides sai da apostila do curso. As 5 oficiais de logaritmo são de 2016 a 2022, e no banco já estão como PISM III.
   **Recomendação:** tirar as 6 partes dos slides do PISM I. O PISM III já cobre logaritmos, e modular e composta ficam no Aprofundamento. As 5 oficiais vão para o bloco de logaritmos do PISM III. Se o dono quiser manter, o bloco "Parte 6 de 6" já está pronto e as partes usam a teoria do PISM III ou do Aprofundamento.
2. **Inequação produto e quociente:** as 4 oficiais de Inequações (2016, 2018, 2020, 2021) exigem o quadro de sinais. A apostila do PISM I só ensina o 1º grau, mas a Teoria do Portal (mat-20) já ensina o quadro de sinais.
   **Recomendação:** pôr o quadro de sinais na parte de Inequações (ou numa parte nova, "Inequação produto e quociente"), com o texto do Portal ou do Aprofundamento. Sem isso, as 4 oficiais não podem ser usadas.
3. **MAT-0023** (2026 q12): a UFJF publicou B, a conta dá A, e o sistema marca A\* desde 13/10/2026 (pendência aberta de 12/11/2026).
   **Recomendação:** usar no bloco com o gabarito A e a nota "gabarito oficial B; pela conta e pelo gráfico, A", como foi feito com o duplo gabarito da FIS-0242. Se o dono preferir evitar, a MAT-0107 entra no lugar.
4. **MAT-0035** (2024 q11, a UFJF aceitou B ou C): **recomendação:** entra, com as duas respostas explicadas na resolução (o banco já diz isso).
5. **MAT-0046** (anulada, 2023): **recomendação:** fica fora. A Função afim já tem 5 oficiais. A ideia (produção que sobe, para e cai) já está como exemplo no Portal.
6. **Erratas das respostas oficiais** (MAT-0076, km² × cm²; MAT-0034, "Antônio" no lugar de Bernardo; MAT-0047, D e E trocados no esboço): as questões estão certas. **Recomendação:** usar normalmente e corrigir só na resolução do professor.
7. **MAT-0045 (unidades de área) e MAT-0060 (PG):** no banco são PISM II. **Recomendação:** MAT-0045 como sobra opcional da parte 2 de Áreas, porque o Portal tem "unidades de área"; MAT-0060 fora.
8. **MAT-0177 e MAT-0213** (Módulo I nas provas do PISM II e do PISM III): **recomendação:** usar. MAT-0177 no bloco de Trigonometria; MAT-0213 numa parte de Equações do 2º grau.
9. **Modelo Livros nos slides:**
   - os exercícios em sala são originais do livro de base (fonte Modelo Livros) e já servem ao professor em sala;
   - as "sala-gêmeas" são gêmeas desses exercícios, não de oficial, e têm fonte Modelo Livros.
   **Recomendação:** nas partes, preferir Modelo PISM I. Em Razão e proporção e Porcentagem, usar os exercícios em sala (originais) e, se faltar, as Modelo IF, com nota. Não usar as sala-gêmeas, para seguir o espírito de "gêmea nunca nos slides".
10. **Cronograma de 34 partes feito antes da teoria nova de 08/11/2026** (como na Física, que passou de 43 para 58). **Recomendação:** medir a apostila (cerca de 1.000 a 1.350 palavras por parte) antes de criar, e passar os blocos para "Questões do PISM · Parte k de n" no `cronograma.json` e num `planejamento/questoes-pism1.md` da Matemática.
11. **Ordem Geometria → Trigonometria** (cronograma e AE) × **Trigonometria → Geometria** (apostila): não muda as questões (a Trigonometria usa Pitágoras e semelhança). **Recomendação:** manter a ordem do AE, como manda a regra dos slides.
12. **Classificações que vale ajustar no banco** (não impedem o uso):
    - MAT-0021 está em Conceito de função, mas é função por partes;
    - MAT-0061 está em Função quadrática, mas é por partes;
    - MAT-0128 está em "Polígonos inscritos e circunscritos", subcapítulo fora do Módulo I (melhor em Polígonos › Polígonos regulares);
    - MAT-0057 está em "Ângulos na circunferência", que a apostila não ensina (o Portal ensina).
    **Recomendação:** reclassificar quando o dono pedir (é escrita no sistema).
