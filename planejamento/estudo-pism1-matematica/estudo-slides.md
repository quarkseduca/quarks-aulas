# Estudo: slides de Matemática do PISM I (padrão, reaproveitamento e plano)

Data: 05/12/2026. É só estudo: nenhum arquivo dos repositórios foi editado e nenhum commit foi feito. A verificação, ao rodar, só confirmou a trava (`core.hooksPath`), que já estava ligada.

**Fontes usadas**
- `quarks-aulas`, branch `claude/nifty-hawking-xye2xh`, igual ao `origin/main` (e4269c2, Física PISM I completa).
- `quarks-cerebro` local igual ao `origin/main` (f74bc1c82, 05/12/2026). `quarks-gestao` local na 41.10, que já está no `origin/main`. **Os clones estão em dia**, ao contrário do estudo da Física (04/12).
- Apostila: `quarks-cerebro/apostilas/pism1/matematica/` (teoria refeita em 08/11/2026 e corrigida em 12/11/2026; 5 capítulos, 21 subcapítulos, 125 blocos, cerca de 62 mil palavras, 137 exemplos, 89 figuras).
- Questões: `apostilas/questoes/modelos/pism1/matematica/` (Modelo PISM e Modelo Livros) e `apostilas/questoes/oficiais/pism1/<ano>/dia1-matematica.md` (77 oficiais, de 2016 a 2026).
- Decisões: `decisoes/registro.md` (08/11 e 12/11/2026), `apostilas/ae/pism1/matematica/ordem.md` (25/10/2026), `marca/paleta.md`.
- **Regra nova no `CLAUDE.md` do `quarks-aulas` (05/12/2026, "Tire essa regra"):** as questões dos slides **não precisam estar na apostila**. Podem ser Modelo do banco do curso (na falta, de um lote próximo, anotado nas notas) ou oficiais, sempre com o código do banco na nota. Gêmeas nunca entram, e nenhuma questão se repete entre partes e blocos. A teoria e os exemplos continuam saindo da apostila do curso.

---

## 1. O padrão da Matemática do IF e o da Física do PISM I

### 1.1 Números medidos (todas as partes, por script)

| | Matemática IF (`aulas/matematica/if`) | Física PISM I (`aulas/fisica/pism1`) |
|---|---|---|
| Arquivos | 44 partes + 9 blocos (53) e 9 `animacoes-*.js` | 60 partes + 11 blocos (71) e 14 `animacoes-*.js` |
| Telas por parte | 11 a 23 (média 16,8) | 12 a 20 (média 16,1) |
| Palavras visíveis por tela (sem notas, resolução e SVG) | **46** em média (36 a 63) | **71** em média |
| Questões por parte | 3 (às vezes 2 ou 4) | 3 (2 a 4) |
| Passo da resolução | média de 39 letras; 14 passos com mais de 80 letras, em 12 arquivos (máx. 123) | média de **36** letras; 12 passos com mais de 80 letras, quase todos em `fundamentos-pism` e `mu-1` (máx. 162) |
| Rótulo da questão | "Questão N · Modelo IF" (28) e "Questão N · IF Sudeste MG 2018" (16) | "Questão N · Modelo PISM" (52), "Questão N · PISM I 2017" (2); nos blocos, "PISM I 2025 · Questão 11" / "· Discursiva 1" |
| `data-nome` da questão | só "Questão N" (12 de 143 têm o assunto) | "Questão N · assunto curto" (153 de 173) |
| Fonte visível da Modelo (`p.fonte`) | sim: "Questão Modelo IF (lote …, m002)" em 18 arquivos | não (a origem fica só nas notas); `p.fonte` só para texto de oficial |
| Código do banco nas notas | sim, em todas as questões ("Modelo IF, lote …, m002, MAT-0727") | sim, em todas, menos `mu-1` (ver seção 5) |
| Partes com animação de JS (`data-anima`) | 36 de 44 (as outras têm `@keyframes` no `<style>`) | 58 de 60 |
| Discursiva | não há | "Questão N · Modelo Livros · discursiva", com uma linha-resposta `<li data-passo="2" data-em="2:certo"><b>✓</b>…` e `ul.itens` para os itens |
| Enunciado longo | letra menor (`font-size` no `p.enunciado`) | classe `questao larga` (área de 960 px, painel em 1000 px) e `.conteudo.compacta` |
| Comentário "Fonte" no topo | curto: capítulo, blocos e lotes | longo: cada teoria, o nome de cada exemplo e atenção da apostila e cada questão (lote, m00k, código), com o motivo quando o lote é "de fora" |

### 1.2 Como é a Matemática do IF (densidade mínima)
- **Texto:** título curto (`h2.titulo`) e no máximo uma frase por caixa. O peso fica na conta e na figura. Ex.: `funcao-afim-1` tem 15 telas e cerca de 49 palavras visíveis por tela.
- **Exemplos:** `.contas` com `.eq` alinhadas no "=", **uma linha por clique** (`data-passo`), muitas vezes em duas colunas (taxa à esquerda, valor inicial à direita), com `pilula-resposta` no fim e a verificação nas notas ("Confira com o outro ponto").
- **Figuras:**
  - geometria em SVG inline (até 27 SVG numa parte: `poligonos-regulares`);
  - gráficos pelo **plotador genérico `fn-figura`** (`animacoes-funcoes.js`, item 16): o gráfico é descrito em JSON no `data-fig` (`xmin`, `xmax`, `curvas` com `f`, `de`/`ate`, `pontos` com `passo`, `areas`, `segs`, `textos`). Ele serve também para a figura parada da questão;
  - cor de destaque nas fórmulas: `\color{#1E4FD8}` (o `--d-forte` da Matemática).
- **Animações (9 arquivos, 52 nomes):**
  - `animacoes-funcoes.js` (48 KB, 16 nomes): `fn-plano`, `fn-maquina`, `fn-palitos`, `fn-tabela`, `fn-vertical`, `fn-reta-a`, `fn-reta-b`, `fn-tanque`, `fn-academias`, `fn-parabola`, `fn-tabela-parabola`, `fn-cortes`, `fn-delta`, `fn-bola`, `fn-canteiro`, `fn-figura`;
  - `animacoes-geometria-a.js`: `angulo-abre`, `euclides-gira`, `transversal`, `triangulo-180`, `tales-feixe`, `semelhanca-k`, `pitagoras-pecas`, `tipo-triangulo`;
  - `animacoes-geometria-b.js`: `geob-diagonais`, `geob-inscrito`, `geob-corda`, `geob-reta`, `geob-duas`, `geob-pi`, `geob-pizza`;
  - `animacoes-conjuntos.js`: `nc-figurinhas`, `nc-crivo`, `nc-reta`, `nc-onibus`;
  - `animacoes-potencias.js`: `pr-dobra`, `pr-virgula`, `pr-soma-raiz`, `um-escada`, `um-carro`;
  - `animacoes-comercial.js`: `com-inversa`, `com-obra`, `com-media`, `com-juros`;
  - `animacoes-algebra.js`: `alg-balanca`, `alg-barras`, `alg-delta`, `alg-terreno`;
  - `animacoes-estatistica.js`: `estat-contagem`, `estat-ordena`;
  - `animacoes-trigonometria.js`: `trig-semelhantes`.

  Todas seguem `window.QuarksAnimacoes[nome] = {inicia, roda, zera}`, conferem `prefers-reduced-motion` e, ao voltar um clique, mostram a figura pronta.
- **Questões:** 3 por parte, misturando Modelo IF e oficiais que sobraram dos blocos. A resolução tem `dados`, de 3 a 6 passos curtos, `resposta`, "Destaque no quadro" e `erros`. As notas dizem "Clique 1 tira o aviso de pausa… Clique 2: gabarito X" e trazem o código MAT-.
- **Blocos "Questões do IF Sudeste":** de 2 a 8 questões, `data-nome` "IF 2024 · produtos notáveis" e rótulo "IF Sudeste MG 2019 · Questão 14".

### 1.3 O que a Matemática do PISM I deve copiar da Física do PISM I
1. **Rótulo:** "Questão N · Modelo PISM"; oficial na parte: "Questão N · PISM I 2022"; no bloco: "PISM I 2025 · Questão 12" ou "PISM I 2025 · Discursiva 1". Lote de outro curso: "Questão N · Modelo IF". Exercício do livro: "Questão N · Modelo Livros", e "· discursiva" quando for o caso.
2. **Código nas notas**, sempre: "Modelo PISM I, lote pism1-matematica-funcao-afim, m007, MAT-09xx". Lote de fora: diga por quê ("não há lote Modelo PISM I de Ângulos e paralelismo"). Oficial: "Questão oficial do PISM I 2024, q11, MAT-0035".
3. **Sem `p.fonte` visível na Modelo.** Na oficial, `p.fonte` só quando a prova cita um texto ou site.
4. **`data-nome` com o assunto:** "Questão 2 · zero da afim". No bloco: "PISM I 2024 · Questão 11".
5. **Passos de cerca de 35 letras**, sem título em negrito, um por linha de quadro. A conversão de unidade ou a troca de forma (fração ↔ decimal) entra como linha própria.
6. **Comentário "Fonte" completo no topo**, com os nomes dos exemplos e atenções da apostila e cada questão com lote, m00k e código.
7. **Capa com notas de roteiro** (o que vem nesta parte e nas próximas) e **emblema que significa algo**. A capa "A seguir" tem um emblema próprio do assunto seguinte (ex.: a parábola amarela que anuncia "Encontros e gráficos do MUV").
8. **"Frase-armadilha" de cada parte** numa caixa "Na prova" ou "Atenção", testada por uma questão de conceito, dito nas notas.
9. **Exemplos com o nome e os números da apostila**, dito nas notas ("Exemplo 'Da tabela à lei' da apostila"). Divergência com a apostila ou com o banco também fica anotada nas notas.
10. **Discursivas no molde da Física:** uma linha-resposta com ✓ e `ul.itens`. São necessárias: 22 das 77 oficiais de Matemática do PISM I são discursivas (29%), e **todas as 5 oficiais válidas de Função afim** são discursivas.
11. **`questao larga` / `.compacta`** para enunciado longo, em vez de baixar a letra abaixo de 22 px.
12. **Animação de conteúdo em toda parte, por JS**, num arquivo por grupo de assuntos, na pasta do curso.
13. **Bloco com problema conhecido explicado na resolução**, como o duplo gabarito da FIS-0242:
    - MAT-0035 (2024 q11, "duas respostas aceitas");
    - MAT-0023 (2026 q12, "gabarito alterado pelo Quarks");
    - MAT-0046 (2023 q15) foi **anulada** e fica fora.

Da Matemática do IF, mantenha:
- a densidade mínima (cerca de 45 palavras por tela, não as 71 da Física);
- o plotador `fn-figura` para todo gráfico;
- as duas colunas de contas.

---

## 2. Cronograma × apostila e o reaproveitamento

### 2.1 O cronograma atual de `pism1/matematica` está velho
O `cronograma.json` tem 4 capítulos e 34 partes, todas com `st` vazio, e segue a `ordem.md` do AE de 25/10/2026. A apostila foi refeita em 08/11/2026, e duas decisões do dono mudam o plano:
- **08/11/2026** (registro, linha 1133): o que o edital do Módulo I não cobra vai para **Aprofundamento** (função modular, composta e inversa, inequação-produto e quociente), e **logaritmos vão para o PISM III**.
- **12/11/2026** (linha 1435): "Logaritmos ficam fora do PISM I".

O edital atual (BNCC, `apostilas/programas/matematica-pism.txt`) põe logaritmos no Módulo III.

| Problema | No cronograma | Na apostila do PISM I |
|---|---|---|
| Partes sem teoria no PISM I | Função modular (2), Função composta e inversa (1), Logaritmos (2), Função logarítmica (1): **6 partes** | não existem (foram para Aprofundamento ou para o PISM III) |
| Nome do subcapítulo | "Conjuntos e intervalos" (2 partes), "Operações, potências e radicais" | 1.1 Conjuntos, 1.3 **Intervalos** (separado, depois de Conjuntos numéricos, porque precisa da reta real) e 1.7 Operações e expressões numéricas. O banco usa esses nomes no campo Subcapítulo. |
| Capítulos | 4: Funções dentro de "Álgebra" e Geometria antes de Trigonometria | 5: Conjuntos e números, Álgebra, **Funções**, Trigonometria, Geometria plana |
| Tamanho | 34 partes (média de 1.800 palavras de apostila por parte) | 62 mil palavras e 137 exemplos. Na régua do IF (cerca de 845 palavras, 3 blocos e 2,9 exemplos por parte) dá **de 47 a 55 partes**; abaixo, proponho 55 |
| Teoria nova sem parte | — | conjunto das partes; divisão proporcional; lucro e prejuízo; câmbio; taxa de variação; imposto por faixas; inequações do 2º grau e exponenciais; pontos notáveis; posições relativas; ângulos na circunferência; razão entre áreas |

**Proposta de estrutura (decisão do dono):**
- **5 capítulos**, na ordem do AE: Conjuntos e números → Álgebra → **Funções** → Geometria plana → Trigonometria. "Funções" vira capítulo próprio, como na apostila; se não virar, o capítulo "Álgebra" teria 36 oficiais e 6 ou 7 blocos.
- **Nomes dos subcapítulos iguais aos da apostila e do banco.**
- **Intervalos logo depois de Conjuntos numéricos**, como na apostila. É a única troca em relação ao AE.

### 2.2 Partes propostas (55) e o que reaproveitar do IF

Coluna "IF": parte do IF que trata do mesmo assunto. "Aproveitar" quer dizer **copiar e adaptar a figura ou o código**: os textos, os exemplos e os números saem da apostila do PISM I, que é mais funda. Os arquivos novos ficam em `aulas/matematica/pism1/` com nomes novos.

**Cap. 1 Conjuntos e números (17 partes)**

| Subcapítulo (apostila) | Partes | Tópicos de cada parte | IF do mesmo assunto | Aproveitar |
|---|---|---|---|---|
| 1.1 Conjuntos (4.206 palavras, 9 exemplos) | 3 | P1 Representação e pertinência; Vazio, unitário, finito e universo · P2 Subconjuntos e inclusão; Conjunto das partes; União e interseção · P3 Diferença e complementar; Diagramas de Venn e problemas de contagem | `conjuntos.html` (parte única, 16 SVG) | os SVG dos diagramas de Venn (dois e três conjuntos), o problema "futebol e vôlei". Animação nova: Venn preenchido "de dentro para fora" (ideia da animação `venn` do Portal, mat-16) |
| 1.2 Conjuntos numéricos (2.578, 6) | 2 | P1 Naturais; Inteiros; Racionais e representação decimal · P2 Dízimas e fração geratriz; Irracionais; Números reais | `conjuntos-numericos-1`, `-2` | `nc-reta` (`animacoes-conjuntos.js`), as telas "O truque da geratriz" e "Raiz de 2 não acaba" (só o desenho) |
| 1.3 Intervalos (1.626, 4) | 1 | O eixo real; Representação de intervalos; Operações com intervalos | não há no IF | base do `nc-reta` para uma animação nova: bolinha cheia ou vazia e a faixa que se pinta; interseção como sobreposição de faixas |
| 1.7 Operações e expressões numéricas (3.161, 7) | 3 | P1 Frações e decimais; Potência de expoente inteiro; Propriedades · P2 Notação científica; Raiz enésima; Radiciação e simplificação · P3 Racionalização; Expoente racional e real | `potencias-radicais-1`, `-2`; `conjuntos-numericos-1` (frações) | `pr-dobra`, `pr-virgula`, `pr-soma-raiz` (`animacoes-potencias.js`) |
| 1.5 Razão e proporção (6.117, 13) | 5 | P1 Razão; Velocidade média e densidade; Escala · P2 Proporção e propriedade fundamental; Outras propriedades · P3 Diretamente e inversamente proporcionais · P4 Divisão em partes direta e inversamente proporcionais · P5 Regra de três simples e composta; Grandeza proporcional ao produto | `razao-proporcao-1` (25 SVG), `-2`; `unidades-medida-2` | `com-inversa`, `com-obra` (`animacoes-comercial.js`), `um-carro` (km/h ↔ m/s, para a velocidade média), as figuras da escala e do mapa |
| 1.6 Porcentagem (2.761, 11) | 3 | P1 Cálculo de porcentagem · P2 Aumentos e descontos (fator); Sucessivos · P3 Lucro e prejuízo; Câmbio | `porcentagem-juros-1` | as telas do fator e dos sucessivos (desenho). Juros simples são do Módulo II: fora. Animação nova: a barra que cresce pelo fator (1 + i) |

**Cap. 2 Álgebra (4 partes)**

| Subcapítulo | Partes | Tópicos | IF | Aproveitar |
|---|---|---|---|---|
| 2.4 Equações do 2º grau (2.514, 5) | 2 | P1 Incompletas; Bhaskara; Discriminante e natureza das raízes · P2 Soma e produto; Problemas | `equacoes-2grau-1`, `-2` | `alg-delta`, `alg-terreno` (`animacoes-algebra.js`). Biquadrada e equação irracional são do IF: fora |
| 2.6 Inequações (1.812, 4) | 2 (ou 1) | P1 Inequações do 1º grau (inverte ao multiplicar por negativo; a tabela de tradução) · P2 Inequações e gráficos; Sistemas de inequações (inequação dupla) | não há (o IF tem equações do 1º grau) | `alg-balanca` adaptada (a balança "pende" e o sinal vira), `fn-figura` para "Inequações e gráficos" |

**Cap. 3 Funções (15 partes)**

| Subcapítulo | Partes | Tópicos | IF | Aproveitar |
|---|---|---|---|---|
| 3.1 Conceito de função (5.366, 6, 12 figuras) | 4 | P1 Plano cartesiano; Função: lei e variáveis · P2 Definição e notação; Domínio, contradomínio e imagem (flechas) · P3 Construir o gráfico; Gráficos para reconhecer; Quando um gráfico é de uma função · P4 Zeros; Estudo do sinal; Crescimento e decrescimento; Leitura e análise de gráficos (extremos) | `conceito-funcao-1`, `-2` | `fn-plano`, `fn-maquina`, `fn-tabela`, `fn-vertical`, `fn-figura` (`animacoes-funcoes.js`). Sequências e palitos são do IF: fora. Nova: diagrama de flechas A → B |
| 3.2 Função afim (5.299, 8, 11 figuras) | 4 | P1 Função afim e coeficientes; Gráfico · P2 Taxa de variação; Crescimento e retas paralelas · P3 Zero e estudo do sinal; Linear e proporcionalidade · P4 Definida por partes; Imposto por faixas; Problemas e modelagem (avaliar 5 partes) | `funcao-afim-1`, `-2` | `fn-reta-a`, `fn-reta-b`, `fn-tanque`, `fn-academias`; `fn-figura` com `de`/`ate` faz a função por partes. Ideias das animações `afim` e `partes` do Portal |
| 3.3 Função quadrática (4.811, 9, 12 figuras) | 4 | P1 Definição e valor num ponto; Gráfico e concavidade (y = kx²) · P2 Zeros; Vértice, máximo e mínimo · P3 Forma fatorada e canônica; Estudo do sinal; Inequações do 2º grau · P4 Problemas de otimização | `funcao-quadratica-1`, `-2` | `fn-parabola`, `fn-tabela-parabola`, `fn-cortes`, `fn-delta`, `fn-bola`, `fn-canteiro` (todas). Ideia da animação `otimizacao` do Portal |
| 3.5 Função exponencial (2.884, 7) | 3 | P1 Função exponencial; Gráfico; Crescimento, decrescimento e comparação · P2 Equações exponenciais; Com mudança de variável; Inequações exponenciais · P3 Crescimento e decaimento (Q₀(1 + i)ᵗ, meia-vida, afim × exponencial) | não há no IF | `pr-dobra` como gancho; `fn-figura` com `"f": "2**x"`. Nova: a meia-vida (ideia da animação `exponencial` do Portal) |

**Cap. 4 Geometria plana (16 partes, na ordem do AE)**

| Subcapítulo | Partes | Tópicos | IF | Aproveitar |
|---|---|---|---|---|
| 5.1 Ângulos e paralelismo (1.463, 4) | 2 | P1 Classificação; Complementares e suplementares (OPV) · P2 Paralelas cortadas por transversal | `angulos-paralelismo-1`, `-2` | `angulo-abre`, `transversal` (`animacoes-geometria-a.js`). Postulados e axioma de Euclides são do IF: fora |
| 5.2 Triângulos (2.276, 6) | 2 | P1 Classificação; Soma dos ângulos e ângulo externo; Condição de existência · P2 Congruência; Isósceles e retângulo; Pontos notáveis | `triangulos-quadrilateros` (1ª metade) | `triangulo-180`, as "varetas" da condição de existência. Nova: congruência (LLL, LAL, ALA, LAAo) e os quatro pontos notáveis |
| 5.3 Semelhança e Tales (1.904, 6) | 2 | P1 Teorema de Tales; Semelhança de figuras e de triângulos · P2 Casos de semelhança; Razão de semelhança e de áreas | `semelhanca-tales-1`, `-2` | `tales-feixe`, `semelhanca-k`; ideia da animação `tales` do Portal |
| 5.4 Teorema de Pitágoras (1.726, 6) | 2 | P1 Pitágoras (com a demonstração por áreas); Triângulo qualquer · P2 Relações métricas; Diagonal do quadrado e altura do equilátero | `pitagoras-1`, `-2` | `pitagoras-pecas`, `tipo-triangulo` |
| 5.5 Polígonos (1.507, 4) | 2 (ou 1) | P1 Classificação; Soma dos ângulos internos e externos · P2 Regulares e ladrilhamento; Número de diagonais | `poligonos-regulares` | `geob-diagonais` (`animacoes-geometria-b.js`). Nova: ladrilhamento (ideia da animação `ladrilho` do Portal; MAT-0035 é de ladrilho). Inscritos e circunscritos são do IF: fora |
| 5.9 Quadriláteros (1.309, 3) | 1 | Paralelogramos; Propriedades dos quadriláteros (diagrama de inclusão); Trapézios (base média) | `triangulos-quadrilateros` (2ª metade) | as figuras dos quadriláteros notáveis e do trapézio |
| 5.6 Circunferência e círculo (2.307, 5, 9 figuras) | 2 | P1 Elementos; Posições relativas · P2 Ângulos na circunferência; Comprimento e arcos | `circunferencia-1`, `-2` | `geob-corda`, `geob-reta`, `geob-duas`, `geob-inscrito`, `geob-pi`. Potência de ponto é do IF: fora |
| 5.7 Áreas (3.117, 8) | 3 | P1 Unidades de área; Retângulo, quadrado e paralelogramo; Triângulos · P2 Trapézio e losango; Polígonos regulares; Círculo · P3 Setor, segmento e coroa; Razão entre áreas de figuras semelhantes; Figuras compostas (malha, hectare) | `perimetros-areas-1`, `-2`; `unidades-medida-2` | `geob-pizza`, `um-escada` (escada da área); ideia da animação `areas` do Portal. Planificações são do IF: fora |

**Cap. 5 Trigonometria (3 partes)**

| Subcapítulo | Partes | Tópicos | IF | Aproveitar |
|---|---|---|---|---|
| 4.6 Triângulo retângulo (3.061, 6, 8 figuras) | 3 | P1 Seno, cosseno e tangente (5, 12, 13) · P2 Relações (tg = sen/cos; sen α = cos(90° − α)); Ângulos notáveis deduzidos · P3 Problemas de altura e distância (elevação, depressão, dois pontos de observação) | `razoes-trigonometricas-1`, `-2`; `pitagoras-1` | `trig-semelhantes` (`animacoes-trigonometria.js`); a diagonal e a altura do equilátero de `pitagoras-1` para os notáveis |

Total: 17 + 4 + 15 + 16 + 3 = **55 partes**. Na régua do IF, o mínimo seria cerca de 47; os pontos "(ou 1)" e "(avaliar 5)" são os que podem mudar.

**Como reaproveitar os scripts.** O `scripts` do cabeçalho é lido em relação à pasta da parte (`caminho.parent / s`).
- Daria para listar `../if/animacoes-funcoes.js`, mas isso amarra o PISM ao IF: mudar o IF mudaria o PISM sem ninguém ver. Não recomendo.
- Copie para `aulas/matematica/pism1/` só o que for usar, com nomes novos e um prefixo novo nas chaves, para não confundir na busca (ex.: `m1-`). Sugestão de arquivos: `animacoes-numeros.js` (conjuntos, numéricos, intervalos, operações), `animacoes-proporcao.js`, `animacoes-equacoes.js`, `animacoes-afim.js`, `animacoes-quadratica.js`, `animacoes-exponencial.js`, `animacoes-geometria-1.js`, `animacoes-geometria-2.js`, `animacoes-trigo.js`.
- O plotador `fn-figura` (com `plano()`, `fmt()` e os ajudantes) é usado por todo o capítulo de Funções. Vale um arquivo só dele (ex.: `animacoes-grafico.js`), listado antes do arquivo da parte (o `scripts` aceita mais de um). Cuidado: cada arquivo registra no `DOMContentLoaded` por prefixo (`[data-anima^='fn-']`). Prefixos diferentes evitam registrar duas vezes.
- As 13 animações do Portal (`quarks-gestao/fonte/estudos-ui.js`: venn, funcao, afim, partes, parabola, otimizacao, exponencial, tales, pitagoras, trigonometria, ladrilho, inscrito, areas) foram feitas para a largura 390 do celular, com outra API. Servem como **ideia e roteiro**; o código não se copia.

### 2.3 Questões disponíveis para as partes e os blocos

**Modelo PISM I no banco** (`modelos/pism1/matematica/`, lote principal mais os `-n1-a`, `-n1-b`…; todas com código MAT-):

| Subcapítulo | Lote e tamanho |
|---|---|
| Conjuntos | 280 |
| Conjuntos numéricos | 190 |
| Intervalos | 50 |
| Operações e expressões numéricas | 150 |
| Equações do 2º grau | 150 |
| Inequações | 90 |
| Conceito de função | 225 |
| Função afim | 160 (o lote principal tem 20: m001 a m014 objetivas e m015 a m020 discursivas) |
| Função quadrática | 170 |
| Função exponencial | 110 |
| Triângulo retângulo | 70 |
| Semelhança e Tales | 110 |
| Pitágoras | 110 |
| Polígonos | 130 |
| Quadriláteros | 70 |
| Circunferência e círculo | 110 |
| Áreas | 150 |
| **Razão e proporção** | **sem lote Modelo PISM**: só `sala-arit` (23, Modelo Livros, "exercício em sala") ou `if-matematica-razao-e-proporcao` |
| **Porcentagem** | **sem lote Modelo PISM**: `sala-c07` (19, Modelo Livros) ou `if-matematica-porcentagem` |
| **Triângulos** | **sem lote Modelo PISM**: `sala-c10` (7, Modelo Livros) ou `if-matematica-triangulos` |
| **Ângulos e paralelismo** | **sem lote PISM nem de sala**: só `if-matematica-angulos-e-paralelismo` (e `-c2`) |

Pela regra nova (05/12/2026), o lote de fora pode entrar, com o motivo nas notas, como a Física fez em `forca-elastica` com o lote Modelo IF. Os lotes `questoes-ae-*` do AE (piloto e treino) são do Portal e não entram.

**Oficiais do PISM I (77, de 2016 a 2026, 7 por ano: 5 objetivas e 2 discursivas):**

| Subcapítulo | Oficiais |
|---|---|
| Conjuntos (3) | MAT-0126 (2016 q10), MAT-0070 (2020 q11), MAT-0058 (2021 q13) |
| Conjuntos numéricos (3) | MAT-0062 (2021, disc.), MAT-0036 (2024 q12), MAT-0028 (2025 q11) |
| Intervalos (1) | MAT-0049 (2022 q11) |
| Operações (1) | MAT-0050 (2022 q12) |
| Equações do 2º grau (1) | MAT-0091 (2018 q11) |
| Inequações (4) | MAT-0122 (2016 q06), MAT-0092 (2018 q12), MAT-0071 (2020 q12), MAT-0059 (2021 q14). São **inequação-produto e quociente**, que a apostila do PISM I não traz (foram para Aprofundamento; o Portal trata) |
| Conceito de função (4) | MAT-0109 (2017 q15, alternativa com log), MAT-0095 (2018 q15, depende da exponencial), MAT-0085 (2019 q12), MAT-0021 (2026 q11) |
| Função afim (5 válidas) | MAT-0089, MAT-0075, MAT-0040, MAT-0034 e MAT-0025, **todas discursivas**. MAT-0046 (2023 q15) foi anulada e fica fora |
| Função quadrática (13) | MAT-0123, 0107, 0096 (disc.), 0084, 0076 (disc.), 0061 (disc.), 0052, 0043, 0038, 0029, 0032, 0023 (gabarito alterado pelo Quarks), 0022 |
| Função exponencial (9) | MAT-0106, 0093, 0074, 0055 (disc.), 0053, 0044, 0037, 0031, 0026 |
| Geometria (20) | Circunferência 1 (MAT-0057); Polígonos 2 (MAT-0128 disc., MAT-0035 com duas respostas aceitas); Quadriláteros 1 (MAT-0124); Semelhança e Tales 4 (MAT-0097 disc., 0087, 0047 disc., 0039); Pitágoras 3 (MAT-0110 disc., 0094, 0056); Áreas 9 (MAT-0125, 0108, 0090 disc., 0088, 0072, 0054 disc., 0042, 0033 disc., 0027) |
| Triângulo retângulo (5) | MAT-0073, 0048 (disc.), 0041 (disc.), 0030, 0024 (disc.) |
| **Fora do PISM I atual (7)** | Logaritmos e Função logarítmica: MAT-0105, 0127, 0111, 0086, 0051 (provas de 2016 a 2022, edital antigo). PG: MAT-0060 (2021). Sistemas de medidas: MAT-0045 (2023; é do Módulo II na apostila) |

**Peso na prova:** Funções 31 (quadrática 13, exponencial 9), Geometria 20 (áreas 9), Conjuntos e números 8, Trigonometria 5, Álgebra 5. Ainda não foi feito, para a Matemática, um raio-x da banca como o `estudo-questoes.md` da Física.

**Blocos "Questões do PISM" propostos (cerca de 10, de 5 a 6 questões, como na Física):**
- Conjuntos e números: 1 ou 2 (8 oficiais);
- Álgebra: 1 (5, com nota sobre a inequação-produto);
- Funções: 4 (30 válidas; sobram cerca de 6 para as partes);
- Geometria plana: 3 (20);
- Trigonometria: 1 (5).

Com mais de um bloco no capítulo, o campo `questoes` do `cronograma.json` é **obrigatório**. A lista vai num `planejamento/questoes-pism1-matematica.md` (ou numa seção do `questoes-pism1.md`), com os blocos e as sobras.

---

## 3. Build e verificação (rodados em 05/12/2026)

- `python3 scripts/verificar_tudo.py`: **tudo certo, 1 aviso**.
  - `ok` build.py --check: `saida/` bate com o build, e os slides da gestão também;
  - `ok` regras das partes (191 partes);
  - `ok` node --check (44 scripts), nome masculino, sem conflitos e sem segredos.
  - Aviso: 4 pendências conhecidas antigas: `fisica/if/eletricidade-questoes-if` e `matematica/if/estatistica-questoes-if` sem "A seguir"; `quimica/if/leis-ponderais` com 2 questões sem alternativas.
- `python3 build.py --check`: "ok: saida/ bate com o build" e "ok: os slides da gestão batem com o build". O `git status` continuou limpo nos dois repositórios.

### Como as partes de `pism1/matematica` serão casadas com o cronograma (`lugar_no_plano`)
- A chave é `CURSOS[meta.curso] + "/" + meta.disciplina`, ou seja, `pism1/matematica` (curso "PISM I", disciplina "matematica").
- **Parte com "Parte k de N":** o `assunto` tem de ser **exatamente** o `t` do subcapítulo no cronograma. Ela casa com a k-ésima entrada que tem esse `t`, procurando nos capítulos em ordem. Ex.: `"assunto": "Função afim", "parte": "Parte 3 de 4"` → 3ª entrada "Função afim".
  - Por isso, o `assunto` "Conjuntos" **não casa** com o cronograma atual ("Conjuntos e intervalos").
  - **O cronograma tem de mudar antes da primeira parte**; senão a verificação falha ("não foi achada em planejamento/cronograma.json") e o `build.py --sistema` põe a parte em "Outros".
- **Parte única:** `assunto` = nome do **capítulo**, `titulo` = nome do **subcapítulo**, `parte` = "Parte única" (ex.: Intervalos e Quadriláteros).
- **Bloco:** `assunto` = nome do capítulo, `parte` = "Questões do PISM" ou "Questões do PISM · Parte k de N", `titulo` = "Questões do PISM".
  - Sem o campo `questoes` no capítulo, todo bloco cai no item único `"pism"` e o "Parte k" é ignorado. Para 2 ou mais blocos, o capítulo precisa de `questoes: [{q: [...]}, …]`, e o `sub` de cada questão tem de ser o nome do subcapítulo (o catálogo usa isso para mostrar a cobertura).
- Nomes de subcapítulo repetidos em capítulos diferentes confundiriam a busca. Na proposta, todos são únicos.

### O que preparar antes da primeira parte
1. **Cor da disciplina:** **nada a fazer.** `[data-disc="matematica"]` já existe em `motor/aula.css` (`--d` #2F6BFF, `--d-forte` #1E4FD8, `--d-escura` #2C2A9E, `--d-clara` #E8F0FF). Está de acordo com `marca/paleta.md`: azul da disciplina, não marinho; a regra "sem azul-marinho" é da identidade visual, não das figuras didáticas (12/11 e 16/11/2026).
2. **Pasta e cabeçalho:** criar `aulas/matematica/pism1/`; cabeçalho com `"disciplina": "matematica", "curso": "PISM I"`. O `build.py` já conhece o curso (`CURSOS`) e a disciplina (`DISCIPLINAS`).
3. **`cronograma.json` de `pism1/matematica` reescrito** (seção 2.1): tirar as 6 partes de fora do Módulo I, usar os nomes da apostila, criar o capítulo Funções, passar para cerca de 55 partes e pôr o campo `questoes` nos capítulos com mais de um bloco.
4. **Catálogo da gestão:** o `catalogo.json` da gestão já tem o plano velho de `pism1/matematica` (38 itens, nenhum com `id`). Basta mudar o cronograma para o catálogo mudar. Depois de cada lote: `python3 build.py --sistema ../quarks-gestao/slides`, commit nos dois repositórios, e as partes só aparecem quando a gestão for publicada (subir `APP_VERSAO`).
5. **`planejamento/cronograma.html` está desatualizado** (ver seção 5): ele embute uma cópia do plano (`const PLANO = …`) com a Física do PISM I em 43 partes e sem a Matemática do IF. Atualize junto com o cronograma novo.
6. **A verificação ainda NÃO confere:** notas em toda tela, código do banco nas notas, rótulo da questão, `.atencao` e `.erros`, tamanho dos passos, letra mínima, zona da câmera e animação citada sem registro. Confira à mão e com o Playwright (`executable_path="/usr/bin/google-chrome"`, `window.QuarksSlides.mostra(i, passo)`).

---

## 4. Checklist de cada parte e ordem de trabalho

### Checklist (Matemática do PISM I)
**Antes**
- [ ] Ler na apostila do PISM I os blocos ("Teoria: …") da parte, com todas as definições, exemplos, atenções, "saiba" e o resumo "O essencial".
- [ ] Separar 3 questões (2 a 4):
  - Modelo PISM I do lote do subcapítulo;
  - ou oficial que sobrou dos blocos;
  - ou lote de fora (Modelo Livros ou Modelo IF), com o motivo.

  Uma delas testa a frase-armadilha da parte. Nunca use gêmea nem `questoes-ae-*`, e não repita questão de outra parte ou de bloco.

**Arquivo**
- [ ] `aulas/matematica/pism1/<assunto>-<k>.html`; o bloco é `<capitulo>-pism[-k].html`. Não renomeie depois que estiver no ar.
- [ ] Cabeçalho `<!--aula {"disciplina":"matematica","curso":"PISM I","assunto":"<t do cronograma>","parte":"Parte k de N","titulo":"…","scripts":[…]} -->`, sem a palavra "aula" nos campos.
- [ ] Comentário "Fonte" completo: seção da apostila, cada teoria, nome de cada exemplo e atenção, e cada questão com lote, m00k e MAT-.

**Telas (de 13 a 19)**
- [ ] Capa: selo "Matemática · PISM I", "Assunto · Parte k de N", `h1`, `sub`, emblema com significado e notas de roteiro.
- [ ] "Para começar" com o gancho da apostila.
- [ ] Conteúdo com **densidade mínima** (cerca de 45 palavras por tela): título curto, uma frase por caixa, fórmula em `caixa-fundamental`, revelação por `data-passo`.
- [ ] Exemplos da apostila, com os mesmos números: `.contas .eq`, uma linha por clique, verificação nas notas, `pilula-resposta`.
- [ ] Gráficos com o plotador (cópia do `fn-figura`); geometria em SVG; toda parte com animação de conteúdo (JS na pasta, `data-anima` e `data-anima-passo`, `prefers-reduced-motion`, só na tela ativa, lenta, nada na zona da câmera).
- [ ] Questões: `data-nome` "Questão N · assunto curto"; rótulo "Questão N · Modelo PISM" (ou "· PISM I 2024", "· Modelo Livros", "· Modelo IF"); sem `p.fonte` na Modelo; exatamente um `2:certo`; discursiva com a linha ✓; `questao larga` para enunciado longo; letra de pelo menos 22 px.
- [ ] `aside.resolucao`:
  - `dados`;
  - passos de **cerca de 35 letras** (nenhum acima de 60), sem título;
  - `resposta` com "**Gabarito X.**";
  - "Destaque no quadro";
  - `erros` (uma linha por alternativa errada).

  Contas conferidas uma a uma, de preferência em Python.
- [ ] `aside.notas` em **toda** tela. Na questão: "Clique 1 tira o aviso de pausa… Clique 2: gabarito X." e "Modelo PISM I, lote …, m00k, MAT-nnnn."
- [ ] Resumo "O essencial", vindo da apostila.
- [ ] "A seguir · Assunto · Parte k de N" com o `h1` da próxima parte e um emblema dela. A última parte do capítulo anuncia "Questões do PISM"; o bloco anuncia a 1ª parte do capítulo seguinte.

**Conferência**
- [ ] `python3 build.py`, `python3 build.py --sistema ../quarks-gestao/slides` e `python3 scripts/verificar_tudo.py`.
- [ ] Playwright: a zona da câmera (nada abaixo de y = 720 à esquerda de x = 620) no último clique de cada tela, e um vídeo curto de cada animação.

### Ordem de trabalho por lote (como a Física: cada lote conferido antes do próximo)
0. **Preparação, num commit só:** decisões do dono (seção 6); `cronograma.json` novo (55 partes, 5 capítulos, `questoes` dos blocos); `questoes-pism1-matematica.md` (blocos e sobras); `cronograma.html` atualizado; copiar e renomear os scripts-base (plotador e ajudantes) para `aulas/matematica/pism1/`.
1. **Lote 1, Funções: Conceito de função (4) e Função afim (4).** É o assunto mais cobrado e o que mais aproveita o IF (`fn-*`). Com ele ficam prontos o plotador do PISM I e o molde da discursiva, porque as oficiais de afim são todas discursivas.
2. **Lote 2:** Função quadrática (4) e Função exponencial (3); depois, os 4 blocos de Funções.
3. **Lote 3:** Conjuntos (3), Conjuntos numéricos (2), Intervalos (1) e Operações e expressões numéricas (3).
4. **Lote 4:** Razão e proporção (5) e Porcentagem (3), com as questões de Modelo Livros ou IF; depois, o bloco ou os blocos de Conjuntos e números.
5. **Lote 5:** Equações do 2º grau (2) e Inequações (2), com o bloco de Álgebra.
6. **Lote 6, Geometria I:** Ângulos (2), Triângulos (2), Semelhança (2) e Pitágoras (2).
7. **Lote 7, Geometria II:** Polígonos (2), Quadriláteros (1), Circunferência (2) e Áreas (3); depois, os 3 blocos de Geometria.
8. **Lote 8:** Triângulo retângulo (3) e o bloco de Trigonometria; ao fim, cronograma com tudo "pronto", registro no cérebro e publicação da gestão (`APP_VERSAO`) quando o dono autorizar.

Também dá para fazer na ordem do AE (Conjuntos e números primeiro). Começar por Funções antecipa o que a prova mais cobra e testa cedo as peças comuns.

---

## 5. Falhas encontradas no caminho (fora do assunto; não corrigidas, porque este trabalho é só leitura)
1. **`aulas/fisica/pism1/mu-1.html` não foi ajustado ao padrão:**
   - rótulos "Questão 1 · estilo PISM" e "Questão 2 · estilo PISM" (linhas 383 e 424);
   - **nenhum código FIS-** no arquivo (nem nas notas);
   - um passo de 108 letras ("Confira a alternativa E…").

   O último commit nele é o f09c5ce, de antes do "Fundamentos ajustados".
2. **`aulas/fisica/pism1/fundamentos-pism.html`:** 8 passos com mais de 90 letras (até 162), com título em negrito. Ficou fora do commit 8410fd1 ("Fundamentos ajustados ao padrão").
3. **`planejamento/cronograma.html` desatualizado:** o plano embutido mostra a Física do PISM I com 43 partes (o JSON tem 60) e a Matemática do IF vazia (o JSON tem 44). Não há gerador no `build.py`; é preciso atualizar à mão ou criar um gerador.
4. **`matematica/if/estatistica-questoes-if.html` sem "A seguir"** (está em `pendencias_conhecidas.json` como aviso). A Física do IF tem o mesmo caso em `eletricidade-questoes-if`.
5. **O plano da apostila do PISM I** (`apostilas/pism1/matematica/plano.md`) ainda diz "Plano não aprovado pelo dono" no topo, embora a decisão de 08/11/2026 diga "aprovada direto". É uma inconsistência só de texto, no cérebro.

---

## 6. Decisões do dono
- ❌ **Estrutura:** 5 capítulos (Conjuntos e números, Álgebra, **Funções**, Geometria plana, Trigonometria, na ordem do AE), com os nomes de subcapítulo da apostila e Intervalos logo depois de Conjuntos numéricos?
- ❌ **Tirar do PISM I as 6 partes** de Função modular, Composta e inversa, Logaritmos e Função logarítmica (o que está no cronograma e no AE, mas não na apostila nem no edital atual), como pedem as decisões de 08/11 e 12/11/2026?
- ❌ **Cerca de 55 partes** (no lugar de 34) e cerca de 10 blocos "Questões do PISM" divididos ("Parte 1 de 4")?
- ❌ **Assuntos sem lote Modelo PISM I** (Razão e proporção, Porcentagem, Triângulos, Ângulos e paralelismo): usar Modelo Livros ou Modelo IF, anotado nas notas, ou criar antes os lotes Modelo PISM I?
- ❌ **Oficiais fora da apostila:** as 4 de Inequações (inequação-produto e quociente) entram no bloco de Álgebra com nota? Ou entra uma tela sobre produto e quociente? As 5 de logaritmo, a de PG e a de Sistemas de medidas ficam fora?
- ❌ **Ordem dos lotes:** começar por Funções (recomendado) ou seguir a ordem do AE?
- ❌ Diga **"pode corrigir"** para eu ajustar `mu-1` e `fundamentos-pism` (rótulo, códigos e passos) e atualizar o `cronograma.html` numa branch.
