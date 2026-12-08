# Matemática do PISM III · estudo do edital, da apostila e das partes (08/12/2026)

- **Data:** 08/12/2026. Estudo só de leitura: nenhuma parte criada, `cronograma.json` sem mudança, nada gravado no sistema.
- **Fontes lidas:** `apostilas/programas/matematica-pism.txt` (Módulo III, págs. 113 a 116: Álgebra, Geometria, Números, Estatística e Probabilidade); `apostilas/ae/pism3/matematica/ordem.md` e as Teorias das unidades; `apostilas/pism3/matematica/plano.md` e `cap01` a `cap05`; cronograma atual `pism3/matematica` (23 partes); slides da Matemática do PISM I, PISM II e IF.
- **Medida:** script `/tmp/claude-0/s/833791140277/scratchpad/mat3/medir.py` (palavras de cada bloco `Teoria:`, caixas `::: exemplo`, linhas `[IMAGEM:`); cobertura conferida por script (cada bloco numa parte só).

## Resumo em 10 linhas
1. **Teoria vigente:** os cinco `cap*.md` de `apostilas/pism3/matematica/`, versão "apostila só com o edital" de 23/11/2026 (Logaritmos e Função logarítmica refeitos em 08/11; Sistemas, Geometria analítica e Combinatória refeitos em 08/11). São **11 subcapítulos, 50 blocos, cerca de 22,7 mil palavras, 52 exemplos e 27 figuras**. `portal/` é a Teoria do Portal e não é fonte.
2. **Programa do Módulo III:** sistemas lineares (até 3 incógnitas; métodos; classificação; interpretação gráfica do 2×2); logaritmos e função logarítmica (bases, propriedades, aplicações, relação com a exponencial); geometria analítica de ponto e reta (distância, ponto médio, localizar pontos e retas, posição da reta pelos coeficientes); contagem (aditivo, multiplicativo, árvore, arranjo, combinação, permutação simples e com repetição); probabilidade (espaço amostral, eventos, experimentos sucessivos). **Todo descritor tem teoria.**
3. **`cap02-funcoes.md`:** só 2.6 Logaritmos e 2.7 Função logarítmica (Módulo III). **`cap04-matrizes-e-sistemas.md`:** só 4.3 Sistemas lineares (escalonamento até 3×3 e classificação, sem matrizes); matrizes, determinantes e Cramer foram para o Aprofundamento (fora do edital).
4. **AE do 3º ano tem 7 unidades fora do edital do PISM III** (pedido do dono, 25/10 e 06/12/2026; teoria do EsPCEx): Função modular, Função composta e inversa, Números complexos, Polinômios, Equações polinomiais, Circunferência e Cônicas. O cronograma atual tem 10 partes delas. **Recomendo deixá-las fora dos slides do PISM III** (os slides são do curso do PISM; o AE segue com elas).
5. **Logaritmos e Função logarítmica** são do Módulo III (estão também no AE do 1º ano, mas os slides do PISM I não têm logaritmo): entram aqui, sem repetir nada.
6. **Cronograma atual:** 23 partes, de antes da teoria nova; 10 de assuntos fora do edital; logaritmos numa "retomada" de 3 partes; Probabilidade condicional dentro de Probabilidade; vários tópicos com nome antigo.
7. **Proposta: 21 partes** em 3 capítulos (os volumes do AE): Álgebra 8, Geometria analítica 4, Combinatória e probabilidade 9. Média de 1 083 palavras e 2,5 exemplos por parte, a régua da Matemática do PISM II (1 070 e 2,7).
8. **Probabilidade condicional (5.5)** vira subcapítulo próprio de uma parte (na apostila já é 5.5); a unidade "Probabilidade" do AE só puxa a 5.4.
9. **Além do programa (nota nas notas do professor):** inequações logarítmicas (o plano da apostila dizia "fora do programa"); probabilidade condicional pela fórmula (o edital pede só experimentos sucessivos; multiplicação de probabilidades e independência estão dentro).
10. **Falhas (só listadas, seção 5):** o `plano.md` ainda lista Inequações logarítmicas como "fora do programa" e a tabela de subcapítulos sem a 5.5; o AE não tem unidade para a 5.5 (Probabilidade condicional).

## 1. Programa × apostila × AE × cronograma atual
| Descritor (Módulo III) | Apostila vigente | Unidade do AE | Cronograma atual |
|---|---|---|---|
| Sistemas lineares: representar, resolver (adição, substituição, comparação, escalonamento), classificar, interpretar o 2×2 | 1.5 Sistemas lineares 2x2 (5 blocos); 4.3 Sistemas lineares (5) | sistemas-lineares-2x2; sistemas-lineares | 2 + 2 partes |
| Logaritmos em diferentes bases e propriedades | 2.6 Logaritmos (6) | logaritmos-pism3 | 3 partes de "retomada" com a função |
| Função logarítmica: contextos (sismos, pH, radioatividade, juros); relação com a exponencial em tabelas e gráficos | 2.7 Função logarítmica (5) | funcao-logaritmica-pism3 | idem |
| Distância entre dois pontos; ponto médio; localizar pontos e retas | 3.1 Ponto e distância (3) | ponto-e-distancia | 1 parte |
| Posição de uma reta pelos coeficientes | 3.2 Reta (6) | reta | 2 partes |
| Contagem: aditivo, multiplicativo, árvore | 5.1 Princípio fundamental da contagem (4) | principio-fundamental-da-contagem | 1 parte |
| Permutação simples e com repetição | 5.2 Permutações (4) | permutacoes | 1 parte |
| Arranjo e combinação simples | 5.3 Arranjos e combinações (5) | arranjos-e-combinacoes | 1 parte |
| Espaço amostral; probabilidade de eventos | 5.4 Probabilidade (4) | probabilidade | 1 parte (com a 5.5) |
| Experimentos aleatórios sucessivos | 5.5 Probabilidade condicional (3) | sem unidade | idem |
| (fora do edital) Função modular; composta e inversa; complexos; polinômios; equações polinomiais; circunferência; cônicas | sem teoria no PISM III (só EsPCEx) | 7 unidades do AE | 10 partes |

## 2. Medida da apostila vigente
| Subcapítulo | Palavras | Exemplos | Figuras | Blocos |
|---|---|---|---|---|
| 1.5 Sistemas lineares 2x2 | 2 375 | 5 | 2 | 5 |
| 2.6 Logaritmos | 2 644 | 8 | 1 | 6 |
| 2.7 Função logarítmica | 1 970 | 6 | 3 | 5 |
| 3.1 Ponto e distância | 1 843 | 5 | 3 | 3 |
| 3.2 Reta | 2 637 | 6 | 7 | 6 |
| 4.3 Sistemas lineares | 2 651 | 5 | 0 | 5 |
| 5.1 Princípio fundamental da contagem | 1 725 | 3 | 2 | 4 |
| 5.2 Permutações | 1 641 | 4 | 1 | 4 |
| 5.3 Arranjos e combinações | 1 940 | 4 | 2 | 5 |
| 5.4 Probabilidade | 1 845 | 3 | 4 | 4 |
| 5.5 Probabilidade condicional | 1 468 | 3 | 2 | 3 |
| **Total** | **22 739** | **52** | **27** | **50** |

## 3. Partes propostas (21)
Ordem do AE (Álgebra, Geometria analítica, Combinatória e probabilidade), sem as unidades fora do edital; dentro, a ordem da apostila. Os tópicos são os nomes dos blocos `Teoria:` da apostila vigente.

| # | Capítulo | sub | Tópicos (blocos) | Palavras | Exemplos | Figuras |
|---|---|---|---|---|---|---|
| 1 | Álgebra | `sistemas-lineares-2x2` | Equação linear com duas incógnitas / Substituição e comparação / Método da adição | 1092 | 2 | 0 |
| 2 | Álgebra | `sistemas-lineares-2x2` | Interpretação gráfica / Problemas com sistemas | 1283 | 3 | 2 |
| 3 | Álgebra | `sistemas-lineares` | Equação linear e solução / Sistema linear e classificação / Sistemas escalonados | 1378 | 1 | 0 |
| 4 | Álgebra | `sistemas-lineares` | Escalonamento / Classificação e discussão | 1273 | 4 | 0 |
| 5 | Álgebra | `logaritmos` | Definição e existência / Consequências da definição / Propriedades operatórias | 1283 | 3 | 0 |
| 6 | Álgebra | `logaritmos` | Mudança de base / Equações logarítmicas / Inequações logarítmicas | 1361 | 5 | 1 |
| 7 | Álgebra | `funcao-logaritmica` | Gráfico da função logarítmica / Crescimento e decrescimento / Inversa da função exponencial | 890 | 2 | 3 |
| 8 | Álgebra | `funcao-logaritmica` | pH, escala Richter e decibel / Tempo em juros e meia-vida | 1080 | 4 | 0 |
| 9 | Geometria analítica | `ponto-e-distancia` | Plano cartesiano e pontos / Distância entre dois pontos | 1190 | 4 | 2 |
| 10 | Geometria analítica | `ponto-e-distancia` | Ponto médio | 653 | 1 | 1 |
| 11 | Geometria analítica | `reta` | Coeficiente angular / Coeficiente angular e taxa / Equação fundamental da reta | 1176 | 3 | 3 |
| 12 | Geometria analítica | `reta` | Equação geral e equação reduzida / Posições relativas de retas / Retas perpendiculares | 1461 | 3 | 4 |
| 13 | Combinatória e probabilidade | `principio-fundamental-da-contagem` | Para que serve contar sem listar / Árvore e matriz das possibilidades / Princípio multiplicativo | 1049 | 1 | 1 |
| 14 | Combinatória e probabilidade | `principio-fundamental-da-contagem` | Princípio aditivo | 676 | 2 | 1 |
| 15 | Combinatória e probabilidade | `permutacoes` | Fatorial / Permutação simples | 807 | 2 | 0 |
| 16 | Combinatória e probabilidade | `permutacoes` | Anagramas / Permutação com repetição | 834 | 2 | 1 |
| 17 | Combinatória e probabilidade | `arranjos-e-combinacoes` | Arranjo ou combinação / Arranjo simples / Combinação simples | 1183 | 2 | 0 |
| 18 | Combinatória e probabilidade | `arranjos-e-combinacoes` | Combinações na geometria / Problemas mistos de contagem | 757 | 2 | 2 |
| 19 | Combinatória e probabilidade | `probabilidade` | Espaço amostral e eventos / Probabilidade de um evento | 859 | 2 | 2 |
| 20 | Combinatória e probabilidade | `probabilidade` | Evento complementar e propriedades / Probabilidade da união | 986 | 1 | 2 |
| 21 | Combinatória e probabilidade | `probabilidade-condicional` | Probabilidade condicional / Multiplicação de probabilidades / Eventos independentes | 1468 | 3 | 2 |

- Partes curtas: Ponto e distância 2 (Ponto médio, 653) e Princípio fundamental 2 (Princípio aditivo, 676); ficam sozinhas porque juntar daria partes de 1 800 palavras. Partes longas: Logaritmos 2 (1 361, com as inequações além do programa) e Reta 2 (1 461).
- **Versão enxuta (19):** juntar Ponto e distância 1 e 2 (1 843) e Princípio fundamental 1 e 2 (1 725). **Versão folgada (23):** dividir Sistemas lineares 1 (1 378) e Reta 2 (1 461).
- Tempo: cerca de 7 h de partes (20 min cada), mais os blocos "Questões do PISM".

## 4. Além do programa e lacunas
- **Além do programa (manter com nota "além do programa"):** Inequações logarítmicas (Logaritmos 2); a fórmula da probabilidade condicional (Probabilidade condicional; multiplicação e independência estão no edital como "experimentos sucessivos"). Mudança de base fica sem nota (o edital pede "diferentes bases").
- **Lacunas:** nenhuma; "localizar pontos e retas" está em 3.1 e 3.2.
- **Fora dos slides do PISM III:** as 7 unidades do AE com teoria do EsPCEx (seção 1). Matrizes, determinantes, Cramer, binômio de Newton, número de Neper e ln estão no Aprofundamento.

## 5. Falhas encontradas (só listadas)
- `apostilas/pism3/matematica/plano.md`: a tabela "Capítulos e subcapítulos" não tem a 5.5 Probabilidade condicional nem os blocos novos de 08/11; "Fora do programa" ainda lista Inequações logarítmicas, que hoje estão na apostila (2.6).
- AE do 3º ano: nenhuma unidade puxa a 5.5 Probabilidade condicional (a unidade `probabilidade` usa só a 5.4).
- Cronograma atual `pism3/matematica`: 10 partes de assuntos fora do edital do Módulo III.

## 6. O que reaproveitar
| Parte nova | De onde | O quê |
|---|---|---|
| Sistemas lineares 2x2 1 e 2 | IF `sistemas-1grau.html` | métodos da substituição e da adição, o gráfico das duas retas |
| Função logarítmica 1 | PISM I `funcao-exponencial-1/2.html` | desenhador de gráfico da exponencial (espelhar por y = x) |
| Função logarítmica 2 | PISM II `juros-compostos-1/2.html`, `progressao-geometrica-*` | juros compostos e crescimento por fator |
| Ponto e distância 1 e 2, Reta 1 e 2 | PISM I `conceito-funcao-*`, `funcao-afim-1..4.html`, `pitagoras-1/2.html` | plano cartesiano, coeficientes da reta, taxa de variação, Pitágoras para a distância |
| Princípio fundamental, Probabilidade | IF `contagem-probabilidade-1/2.html` | árvore de possibilidades, espaço amostral |
| Combinações na geometria | PISM II `prismas-*`, `piramides-*` (desenhos de polígonos e sólidos) | diagonais e triângulos de um polígono |
- Nenhuma parte de Matemática tem hoje animação de escalonamento, de anagramas nem de árvore de probabilidade sucessiva: são novas.
