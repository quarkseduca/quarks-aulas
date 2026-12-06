# Estudo: slides de Matemática do PISM II (padrão atual, reaproveitamento e animações)

Data: 06/12/2026. É só estudo: nenhum arquivo dos repositórios foi editado, nenhuma parte foi criada e nenhum commit foi feito (a única escrita é este relatório). Molde: `../estudo-pism2-fisica/estudo-slides.md` e `../estudo-pism1-matematica/estudo-slides.md`.

**Fontes usadas**
- `quarks-aulas`, branch `claude/nifty-hawking-xye2xh`, igual ao `origin/main` (b430b55, 06/12/2026, Física do PISM II completa). A **Matemática do PISM I está completa** (51 partes e 10 blocos) e é o padrão de referência; a Física do PISM II, terminada hoje, entra na comparação como a mais recente.
- `quarks-cerebro` igual ao `origin/main` (4be5ad3a8) e `quarks-gestao` no `main` da 42.10.
- Abertos e lidos: os cabeçalhos e os `data-anima` de todas as partes de `aulas/matematica/pism1/` e `aulas/matematica/if/`, os nomes de tela das partes do IF que tocam assuntos do PISM II, `animacoes-mhs-a.js` (Física do PISM II), o `gira` de `quimica/if/animacoes-materia.js` (rede 3D), `motor/aula.css` e a seção de regras de `scripts/verificar_tudo.py` (via o estudo da Física, conferida de novo).
- Apostila: `quarks-cerebro/apostilas/pism2/matematica/` (cap01, cap02, cap03, cap05, cap06 e cap07; não existe cap04) e a pasta `figuras/` (scripts `*_figuras.py` e PNG).
- Medidas por script (pasta `/tmp/claude-0/s/833791140277/scratchpad/mat2/`): `medir.py` (números agregados, o mesmo da Física) e `zona.py` (zona da câmera no navegador, Playwright, último clique de cada tela). A apostila foi medida com `../fis2/apost.py`.

---

## 1. O padrão atual

### 1.1 Números (todas as partes, por script)
"Palavras por tela" = texto visível das telas de conteúdo (sem capa, questões, notas, resolução e SVG; cada fórmula conta 1). "Letras do passo" = texto de cada `li` de `ol.passos`, com a fórmula sem os comandos do LaTeX.

| | **Matemática PISM I** (referência) | Matemática IF | Física PISM II (a mais recente) |
|---|---|---|---|
| Arquivos | 51 partes + 10 blocos, 14 js, 122 nomes de animação | 44 partes + 9 blocos, 9 js, 51 nomes | 75 partes + 14 blocos, 28 js, 179 nomes |
| Telas por parte | **14 a 23 (média 18,4)** | 11 a 23 (16,8) | 11 a 24 (16,8) |
| Palavras por tela | **47** (9 a 99; mediana 46) | 43 (10 a 119) | 74 (19 a 164) |
| Questões por parte | 3 a 4 (3,2) | 2 a 4 (3,2) | 3 a 4 (3,9) |
| Passos da resolução | 1.144, média **21** letras, máx. 49; 49 com `<b>` (o "A)" da discursiva) | 718, média 27, máx. 75; 234 com título em negrito | 1.745, média 27, máx. 65 |
| Rótulo da questão | "Questão N · Modelo PISM" (117); bloco "PISM I AAAA · Questão N" (40) e "· Discursiva N" (12); "Questão N · Modelo IF" (15); "Questão N · PISM I AAAA" (12); "· Modelo Livros · discursiva" (8) | "Questão N · IF Sudeste MG AAAA" (87), "Questão N · Modelo IF" (56), 18 sem rótulo | "Questão N · Modelo PISM" (225) e "· Discursiva" (46); bloco "PISM II AAAA · Questão N" (48) |
| `data-nome` com o assunto | 216 de 216 | 58 de 189 | 375 de 375 |
| Código do banco nas notas | 216 de 216 | 189 de 189 | 375 de 375 (3 da `gases-3` com QUI-, de propósito) |
| `p.fonte` visível | 0 | 129 | 0 |
| Discursivas | 29 | 0 | 79 |
| `.compacta` / `questao larga` | 21 / 0 | 0 / 0 | 27 / 0 |
| Partes com animação de JS | **51 de 51** | 35 de 44 | 75 de 75 |
| Arquivos com `@keyframes` | 26 | 33 | 64 |
| Comentário "Fonte" | 469 a 1.956 letras (média 1.304) | 255 a 628 (408) | 438 a 1.038 (679) |
| Telas sem `aside.notas` | 0 de 1.011 | 0 de 801 | 0 de 1.374 |
| Resolução com `.atencao` e `.erros` | 216 de 216 | 189 de 189 | 375 de 375 |

**Conclusão:** a Matemática do PISM II segue a Matemática do PISM I em tudo. Ela tem densidade mínima (cerca de 45 palavras por tela), passos de cerca de 20 a 35 letras, 3 questões por parte, molde de discursiva e animação de JS em toda parte. O comentário "Fonte" é completo. A Física do PISM II só serve de fonte de animações (MHS e MCU, seção 3.3).

### 1.2 Anatomia de uma parte (igual à da Matemática do PISM I)
- **Cabeçalho:** `<!--aula {"disciplina": "matematica", "curso": "PISM II", "assunto": "<t do subcapítulo no cronograma>", "parte": "Parte k de N", "titulo": "…", "scripts": ["animacoes-<grupo>.js"]} -->`, seguido do **comentário "Fonte"** completo (seção da apostila, cada "Teoria:", nome e números de cada exemplo e atenção, cada questão com lote, m00k e MAT-, e as animações).
- **`<style>` da parte:** copiar o bloco de uma parte recente da Matemática do PISM I (`funcao-exponencial-2.html` ou `areas-2.html`): `.painel-questao .figura`, `.itens`, `.conteudo.compacta`, `.resumo.compacto` e os `@keyframes`.
- **Telas:** capa (selo "Matemática · PISM II", "Assunto · Parte k de N", `h1`, `sub`, emblema com significado, notas de roteiro), depois "Para começar" com o gancho da apostila. O conteúdo tem título curto, uma frase por caixa e a fórmula em `caixa-fundamental`. Os exemplos usam `.contas .eq`, uma linha por clique, muitas vezes em duas colunas, com `pilula-resposta`. Vêm então a frase-armadilha, a tela de animação, 3 questões, o resumo "O essencial" e o "A seguir".
- **Gráficos:** pelo plotador genérico (cópia do `fn-figura` do IF, que no PISM I virou `cf-`, `af-`, `fq-` e `ex-figura`, uma por arquivo). O gráfico é descrito em JSON no `data-fig`; com `"anima": true` as curvas se desenham. A mesma peça serve para a figura parada da questão.
- **Cor da disciplina:** `[data-disc="matematica"]` já existe em `motor/aula.css` (`--d` #2F6BFF, `--d-forte` #1E4FD8). Destaque nas fórmulas: `\color{#1E4FD8}`. **Nada a preparar.**

### 1.3 Régua de tamanho e proposta de número de partes
A apostila do PISM II (teoria de 08/11/2026) tem 43.748 palavras, 82 blocos "Teoria:", 109 exemplos e 77 figuras.

A régua da Matemática do PISM I é de 1.160 palavras, 2,5 blocos e 2,6 exemplos por parte (59.183 palavras em 51 partes). Por ela, a Matemática do PISM II teria 38 partes pelas palavras, 33 pelos blocos e 42 pelos exemplos. O cronograma atual tem **27**, feito antes da teoria de 08/11. Proposta deste estudo: **cerca de 40 partes** (versão enxuta de 36). O número final sai do `estudo-edital.md`.

| Subcapítulo (apostila) | Palavras · blocos · exemplos · figuras | Cronograma hoje | Proposta |
|---|---|---|---|
| 1.9 Sistemas de medidas | 1.819 · 3 · 4 · 3 | 2 | 2 |
| 2.1 Progressão aritmética | 3.363 · 6 · 6 · 4 | 2 | 3 |
| 2.2 Progressão geométrica | 3.330 · 6 · 6 · 2 | 2 | 3 |
| 7.1 Juros simples | 1.748 · 3 · 5 · 1 | 1 | 2 |
| 7.2 Juros compostos | 2.105 · 4 · 8 · 2 | 2 | 2 |
| 3.1 Lei dos senos e dos cossenos | 2.465 · 3 · 5 · 4 | 2 | 2 |
| 3.2 Ciclo trigonométrico | 3.769 · **9** · **11** · 9 | **1** | **4** |
| 3.3 Funções trigonométricas | 3.684 · 6 · 6 · 10 | 2 | 3 |
| 3.4 Identidades e equações | 2.380 · 4 · 8 · 3 | 1 | 2 |
| 5.6 Geometria de posição | 1.570 · 3 · 4 · 3 | 1 | 1 |
| 5.1 Prismas | 3.181 · 6 · 8 · 9 | 2 | 3 |
| 5.2 Pirâmides | 2.530 · 4 · 5 · 6 | 1 | 2 |
| 5.3 Cilindro | 1.823 · 3 · 5 · 4 | 1 | 1 |
| 5.4 Cone | 1.975 · 3 · 6 · 4 | 1 | 2 |
| 5.5 Esfera | 2.110 · 4 · 6 · 3 | 1 | 2 |
| 5.7 Sólidos inscritos e circunscritos | 1.260 · 2 · 5 · 4 | 1 | 1 |
| 6.1 Gráficos e tabelas | 2.486 · 6 · 4 · 4 | 2 | 2 |
| 6.2 Medidas de tendência central | 1.922 · 4 · 4 · 0 | 1 | 2 |
| 6.3 Medidas de dispersão | 1.204 · 3 · 3 · 2 | 1 | 1 |
| **Total** | 43.748 · 82 · 109 · 77 | **27** | **40** |

O pior caso é o **Ciclo trigonométrico**: 9 blocos e 11 exemplos numa parte só, que na régua dariam 4.

**Divergências entre o cronograma e a apostila** (para o `estudo-edital.md` decidir; a verificação falha se o `assunto` da parte não bater com o `t` do cronograma):
- Nomes de subcapítulo:
  - "Identidades e equações **trigonométricas**" no cronograma, e "Identidades e equações" na apostila;
  - "Geometria de posição **e planificações**", e "Geometria de posição";
  - "**Média, moda e mediana**", e "Medidas de tendência central".
  - O `sub` do cronograma já usa os nomes do AE.
- Tópicos do cronograma sem os blocos novos da apostila:
  - Sequências: lei de formação, Propriedades e Interpolação (PA e PG);
  - Ciclo: Comprimento de um arco, Simetrias no ciclo e Tangente de um arco;
  - Funções trigonométricas: Movimentos periódicos;
  - Prismas: Diagonal do bloco retangular e Princípio de Cavalieri;
  - Pirâmides: Apótemas e relações métricas;
  - Esfera: Secção plana da esfera;
  - Gráficos e tabelas: População, amostra e variável e Distribuição em classes;
  - Juros: "Juros simples, PA e função afim" e "Taxas variáveis e desvalorização".
- Ordem dentro do subcapítulo:
  - na apostila, a 3.1 começa pela Lei dos cossenos, e o cronograma começa pela Lei dos senos;
  - Geometria de posição é a 5.6 da apostila, mas vem primeiro no AE e no cronograma, e assim deve ficar, porque planificação abre o capítulo;
  - Juros (cap. 7) está no capítulo 1, como no AE. Também deve ficar assim (juros simples é PA, juros compostos é PG).

---

## 2. O que a verificação e o `build.py` exigem (sem mudança desde a Física)
- A verificação falha se:
  - o cabeçalho não for JSON válido ou faltar campo, ou a disciplina e o curso não baterem com a pasta (`aulas/matematica/pism2/` ↔ `"matematica"`, `"PISM II"`);
  - um script listado não existir, ou a parte não for achada no cronograma (`lugar_no_plano`);
  - houver `section` desbalanceada, ou a 1ª tela não for capa com `h1`, ou a última não for "A seguir";
  - faltar `data-nome`;
  - na questão, faltar `.area-resolucao`, `.pilula-pausa`, `.painel-questao` ou as alternativas, não houver exatamente um `certo`, ou faltar `.dados`, `.passos` ou `.resposta`;
  - aparecer a palavra "aula" fora das questões;
  - o `node --check` acusar erro;
  - houver nome feminino do Quarks ou segredo;
  - o `build.py --check` acusar diferença.
- **Não confere:**
  - notas em toda tela;
  - código do banco nas notas e rótulo;
  - tamanho dos passos e letra mínima;
  - **zona da câmera**;
  - animação citada e não registrada;
  - "A seguir" igual à próxima parte.

  Isso se confere à mão, com o `medir.py` e com o `zona.py`.
- **Casamento com o cronograma** (`pism2/matematica`):
  - em "Parte k de N", o `assunto` tem de ser exatamente o `t` do subcapítulo;
  - na parte única, `assunto` = capítulo e `titulo` = subcapítulo;
  - no bloco, `assunto` = capítulo, e com 2 ou mais blocos o capítulo precisa do campo `questoes`.

  **O cronograma muda antes da primeira parte**, senão a verificação falha e o `--sistema` põe a parte em "Outros".
- **Zona da câmera na Matemática do PISM I** (Playwright, último clique de cada tela, 61 arquivos): resultado na seção 7.

---

## 3. O que dá para reaproveitar

"Aproveitar" quer dizer **copiar e adaptar a figura ou o código** para `aulas/matematica/pism2/`, com nome e prefixo novos. Os textos, os exemplos e os números saem da apostila do PISM II. Não liste `../if/…` nem `../pism1/…` no `scripts`: isso amarra um curso ao outro.

### 3.1 Matemática do IF (`aulas/matematica/if/`)
| Parte do IF | Telas que interessam | Serve para |
|---|---|---|
| `unidades-medida-1` | "A escada das unidades", "Massa", "Capacidade", "Exemplo: sacos no caminhão", `um-escada` | Sistemas de medidas · Parte 1 e 2 |
| `unidades-medida-2` | "Escada da área", "Volume e litro", "Exemplo: aquário", "km/h e m/s", "O fator 3,6", `um-escada`, `um-carro` | Sistemas de medidas (área, volume, litro, conversões) |
| `porcentagem-juros-2` | "O empréstimo de Lúcia", "Capital, taxa, tempo, juros, montante", "Mês a mês", "Em quanto tempo dobra", "Taxa anual, tempo em meses", `com-juros` | Juros simples (o desenho do "mês a mês"; a apostila do PISM II liga com PA e função afim) |
| `porcentagem-juros-1` | "Média aritmética", "Média ponderada", "Exemplo: a nota que falta", `com-media` | Medidas de tendência central |
| `estatistica-1` | "População e amostra", "Amostra que representa", "Tipos de variável", "Tabela de frequências", `estat-contagem` | Gráficos e tabelas · Parte 1 |
| `estatistica-2` | "Qual gráfico usar", colunas, setores, linhas, "Gráfico que engana", "Moda", "Mediana: quantidade par", `estat-ordena` | Gráficos e tabelas · Parte 2 e Tendência central |
| `perimetros-areas-2` | "Figuras planas e sólidos", "Faces, arestas e vértices", "Exemplo: prisma hexagonal", "Planificação", "Plano ou espacial" | Geometria de posição (planificações) |
| `razoes-trigonometricas-1` e `-2` | figuras do triângulo retângulo, `trig-semelhantes` | lembrete na Lei dos senos e dos cossenos |

O IF **não tem** PA, PG, juros compostos, ciclo, funções trigonométricas, equações trigonométricas, prismas, pirâmides, corpos redondos, histograma nem dispersão.

### 3.2 Matemática do PISM I (`aulas/matematica/pism1/`), peças comuns
- **Plotador:** `ex-figura` (`animacoes-exponencial.js`) ou `fq-figura`. Copiar **uma vez** para um arquivo próprio do PISM II (seção 4). Ele serve para:
  - PA × função afim e PG × exponencial;
  - juros simples × compostos;
  - funções trigonométricas, se ganhar marcação do eixo x em múltiplos de π (o plotador atual só marca números);
  - histograma e gráfico de linhas.
- **Afim e exponencial:** `af-taxa`, `af-reta-a` (PA e função afim, juros simples); `ex-dobra`, `ex-corrida`, `ex-afim-exp`, `ex-meia-vida` (PG e exponencial, juros compostos, depreciação).
- **Porcentagem:** `pc-fator`, `pc-sucessivos` (fator 1 + i, taxas variáveis e desvalorização).
- **Geometria:** `gpc-hexagono`, `gpc-poligono` (área da base hexagonal do prisma e da pirâmide), `gpc-arco` e `gpc-setor` (comprimento de arco no ciclo e o setor da planificação do cone), `gpb-pitagoras-prova` e `gpb-semelhantes` (apótemas e diagonal do bloco), `gpc-pi` (comprimento da circunferência para a lateral do cilindro).
- **Trigonometria:** `tr-semelhantes`, `tr-complementar` (revisão rápida de seno e cosseno no triângulo, antes da lei dos cossenos e do ciclo).

### 3.3 Física (o mais útil para a Trigonometria)
- `fisica/pism2/animacoes-mhs-a.js` e `-b.js`, que trazem `oo-mhs-a-mcu`, `oo-mhs-b-mcu` e `oo-mhs-b-graficos`:
  - a **projeção do MCU** num eixo, que é exatamente o seno e o cosseno do ciclo;
  - o gráfico x(t) se desenhando.
  - Base para a "Função seno a partir do ciclo" e para "Movimentos periódicos" (3.3).
- `fisica/pism2/animacoes-ondas-a.js` (`oo-onda-a-periodica`): a senoide que corre, para período e deslocamento.
- `fisica/pism1/animacoes-circular.js` (`circ-mcu`, `circ-bike`): o ponto girando com o ângulo em radianos, para "Arcos e ângulos em radianos".

### 3.4 3D em SVG (Geometria espacial)
- Nenhuma parte de Matemática tem sólido girando. O código pronto mais perto é a função `gira(q, ax, ay)` de `quimica/if/animacoes-materia.js` (`rede-3d`: o diamante e o fulereno giram devagar), mais o retículo de `quimica/if/animacoes-ligacoes.js`. São 15 linhas: rotação em dois eixos e projeção, com a ordem de desenho pela profundidade.
- Para sólidos de arestas basta isso mais um teste de face visível, que tracejaria as arestas escondidas, como na apostila.
- As figuras da apostila (`figuras/prisma_figuras.py`, `piram_figuras.py`, `cilcone_figuras.py`, `esf_figuras.py`, `cap05_figuras.py`) usam **perspectiva cavaleira** (eixo de profundidade a 35°, reduzido à metade), aresta escondida tracejada e contorno escuro.
  - Para a figura parada, refaça em SVG com a mesma função `p(x, y, z)` (3 linhas em JS).
  - Para o sólido que gira, use a projeção ortográfica do `gira`.
  - As duas convivem: a figura parada fica em cavaleira, igual à apostila, e a animação gira.

### 3.5 Ideias do Portal (não copie o código)
`quarks-gestao/fonte/estudos-ui.js` tem animações do PISM II de Matemática feitas para a largura 390 do celular, com outra API. Servem de roteiro:
- Trigonometria: `trigciclo`, `senoide`, `equacaotrig`, `leicossenos`;
- Sequências e juros: `gauss`, `metades`, `juros`;
- Geometria espacial: `planificacao`, `cavalieri`, `terco` (a pirâmide como um terço do prisma);
- Estatística: `mediana`, `dispersao`.

### 3.6 Figuras da apostila do PISM II
São 77 figuras citadas. Todas viram SVG inline no visual da marca, com os nomes e números da apostila:
- **Gráficos** (`seq-pa-afim`, `seq-pg-exponencial`, `trig15-*`, `fin-*`, `estat-*`): pelo plotador. São 10 figuras na 3.3, todas gráficos de função.
- **Ciclo** (`trig13-*`, 12 figuras): SVG do ciclo com um ajudante comum (circunferência, eixos, arco, ponto P(cos, sen)). Esse ajudante deve ficar no JS do grupo, para não repetir o SVG em 4 partes.
- **Sólidos** (cap. 5, 33 figuras): função cavaleira no JS do grupo.

---

## 4. Animações propostas (todas mostram o conteúdo)

São 9 arquivos, cada um com um prefixo próprio, para nenhum registrar animação de outro no `DOMContentLoaded`. Cada arquivo segue `window.QuarksAnimacoes[nome] = {inicia, roda, zera}` e confere `prefers-reduced-motion`. A animação só roda na tela aberta e depois do clique da figura, e ao voltar um clique mostra a figura pronta. Os ciclos são de 4 a 7 s, e as voltas de 20 a 30 s.

| Arquivo (prefixo) | Partes | Nomes propostos e o que mostram |
|---|---|---|
| `animacoes-grafico-m2.js` (`gm-`) | todas as que têm gráfico | `gm-figura`: o plotador (cópia do `ex-figura`) com eixo em radianos (`"xpi": true` marca π/2, π, 3π/2, 2π) e barras (histograma, colunas). Vem antes do JS do grupo no `scripts` |
| `animacoes-medidas.js` (`md-`) | Sistemas de medidas 1 e 2 | `md-escada` (o valor desce a escada de unidades multiplicando por 10, ×100 na de área, ×1000 na de volume); `md-quadriculado` (1 m² se enche de 10 000 quadradinhos de 1 cm²); `md-litro` (o cubo de 1 dm³ se enche de água: 1 L); `md-carro` (km/h ↔ m/s, o fator 3,6; adaptado de `um-carro`) |
| `animacoes-sequencias.js` (`sq-`) | PA 1 a 3, PG 1 a 3 | `sq-flechas` (posição → termo: a sequência como função); `sq-escada` (a PA como escada que sobe r a cada degrau); `sq-gauss` (duas escadas iguais, uma de cabeça para baixo, fecham um retângulo: Sₙ = (a₁ + aₙ)n/2); `sq-interpola` (os meios aritméticos entram entre os extremos); `sq-pa-afim` (os pontos da PA caem sobre uma reta); `sq-pg-barras` (cada barra é q vezes a anterior); `sq-metades` (o quadrado de lado 1 se corta ao meio sem fim e a soma encosta em 1: PG infinita); `sq-pg-exp` (os pontos da PG sobre a exponencial) |
| `animacoes-juros.js` (`jr-`) | Juros simples 1 e 2, Juros compostos 1 e 2 | `jr-simples` (o montante sobe o mesmo tanto por mês: barras de PA); `jr-compostos` (cada mês rende sobre o anterior: barras de PG, "bola de neve"); `jr-comparacao` (a reta e a curva se cruzam em t = 1: antes o simples rende mais, depois o composto); `jr-taxas` (1 + i aplicado 12 vezes = 1 + taxa anual); `jr-desvalorizacao` (o carro perde 10% ao ano: fator 0,9); `jr-variaveis` (fatores diferentes empilhados, como `pc-sucessivos`) |
| `animacoes-trigonometria-a.js` (`ta-`) | Lei dos senos e dos cossenos 1 e 2, Ciclo 1 a 4 | `ta-cossenos` (o ângulo A abre e o lado a cresce; em 90° vira Pitágoras, e acima de 90° o termo −2bc·cos A passa a somar); `ta-senos` (o triângulo inscrito: a/sen A = 2R, com o diâmetro aparecendo); `ta-area` (a altura h = b·sen A desce e a área ½·b·c·sen A se pinta); `ta-radiano` (o raio se curva sobre o arco: 1 rad, e cabem 2π raios na volta); `ta-arco` (ℓ = α·r); `ta-ciclo` (P gira e as sombras nos eixos são cos e sen); `ta-congruos` (voltas inteiras param no mesmo ponto: 30°, 390°, −330°); `ta-simetrias` (30° se espelha em 150°, 210° e 330°); `ta-sinais` (os quadrantes acendem com os sinais de sen e cos); `ta-reducao` (o arco de 2º, 3º ou 4º quadrante volta ao 1º); `ta-tangente` (a reta OP corta o eixo das tangentes, que cresce sem limite perto de 90°) |
| `animacoes-trigonometria-b.js` (`tb-`) | Funções trigonométricas 1 a 3, Identidades e equações 1 e 2 | `tb-seno-ciclo` (**a peça central:** o ciclo gira à esquerda e a altura de P desenha a senoide à direita); `tb-cosseno` (igual, com a sombra horizontal); `tb-a-b` (a e b sobem a curva e esticam a amplitude: imagem [a − b, a + b]); `tb-periodo` (c comprime a curva: P = 2π/c); `tb-fase` (d desliza a curva para o lado); `tb-roda` (a roda-gigante: a altura da cadeira é uma senoide; adaptado de `oo-mhs-a-mcu`); `tb-mare` (o barco sobe e desce com a maré, com a curva do dia); `tb-relacao` (o triângulo dentro do ciclo: sen² + cos² = 1, com os quadrados dos catetos); `tb-eq-seno` (a reta y = ½ corta o ciclo em dois pontos, que aparecem também no gráfico: duas soluções por volta); `tb-eq-tangente` (as soluções a cada π) |
| `animacoes-espacial-a.js` (`ea-`) | Geometria de posição, Prismas 1 a 3, Pirâmides 1 e 2 | ajudantes `cav()` (cavaleira) e `gira()` (da Química); `ea-planifica` (o cubo se abre em cruz sobre a mesa; o prisma hexagonal também); `ea-euler` (V, A e F acendem um a um e V − A + F = 2); `ea-gira` (o prisma gira devagar, uma volta em 25 s, mostrando bases e faces laterais); `ea-reto-obliquo` (as arestas laterais se inclinam); `ea-diagonal` (a diagonal da base e depois a do bloco: d = a√3 no cubo); `ea-cubinhos` (o bloco se enche de camadas de cubinhos: V = a·b·c); `ea-cavalieri` (uma pilha de cartas desliza de reta a oblíqua, com o mesmo volume); `ea-apotemas` (o triângulo retângulo altura, apótema da base e apótema da face se destaca dentro da pirâmide); `ea-terco` (a pirâmide cheia de água esvazia três vezes no prisma de mesma base e altura) |
| `animacoes-espacial-b.js` (`eb-`) | Cilindro, Cone 1 e 2, Esfera 1 e 2, Sólidos inscritos | `eb-revolucao` (o retângulo gira em torno de um lado e gera o cilindro; o triângulo retângulo gera o cone; o semicírculo gera a esfera); `eb-desenrola` (a lateral do cilindro se desenrola num retângulo de largura 2πr); `eb-setor` (a lateral do cone se abre num setor de raio g); `eb-cone-terco` (o cone enche o cilindro em três vezes); `eb-seccao` (o plano desce pela esfera e o círculo da secção muda: r² = R² − d²); `eb-arquimedes` (esfera + cone = cilindro, com água); `eb-casquinha` (cone + meia esfera, do exemplo da apostila); `eb-inscrita` (a esfera cresce dentro do cubo até tocar as faces: R = a/2) |
| `animacoes-estatistica-m2.js` (`es-`) | Gráficos e tabelas 1 e 2, Tendência central 1 e 2, Dispersão | `es-contagem` (os dados caem na tabela de frequências; de `estat-contagem`); `es-colunas` (as barras crescem); `es-setores` (cada setor abre 360°·f); `es-linhas`; `es-classes` (os valores caem nas classes e o histograma se forma); `es-gangorra` (a média é o ponto de equilíbrio da régua com os dados); `es-ponderada` (os pesos viram blocos empilhados); `es-ordena` (os dados se ordenam e o do meio acende: mediana; de `estat-ordena`); `es-dispersao` (duas turmas com a mesma média e espalhamentos diferentes); `es-desvios` (os desvios até a média viram quadrados: a variância é a média das áreas) |

Total: 9 arquivos (além do plotador) e cerca de 70 nomes, de 1 a 4 por parte. Nas questões, a animação só entra quando ajuda a ler a figura, por exemplo o sólido girando devagar numa questão de planificação.

---

## 5. Riscos e como evitar

1. **Zona da câmera** (nada abaixo de y = 720 à esquerda de x = 620):
   - o ciclo e o gráfico lado a lado ocupam a largura toda e tendem a descer. Use a figura à direita (x de 940 a 1760) ou um ciclo de no máximo 520 px de altura no alto;
   - os sólidos altos (cilindro, cone em pé, pirâmide) ficam do lado direito;
   - confira com o `zona.py` no último clique de cada tela.
2. **3D em SVG:**
   - a rotação não pode trocar a aresta tracejada errada. Use o teste de face visível pela normal ou deixe o sólido "de vidro", com todas as arestas cheias e faces translúcidas;
   - a figura parada fica em cavaleira, igual à apostila, e só a tela da animação gira;
   - para não pesar, use no máximo 30 vértices (o cilindro e o cone com 24 pontos na borda bastam).
3. **Fórmulas longas:**
   - Sₙ da PG finita, lei dos cossenos com o ângulo isolado, variância com somatório, M = C(1 + i)ᵗ com logaritmo (que não há: o PISM II não usa log, então "em quanto tempo" sai por tentativa ou tabela);
   - use `.contas` em duas colunas e quebre em linhas;
   - nos passos da resolução, uma conta por linha, com cerca de 25 letras, sem LaTeX enorme. A Matemática do PISM I tem máx. 49 letras: mantenha;
   - variância e desvio padrão: tabela de desvios (x, x − x̄, (x − x̄)²) em vez de fórmula de somatório num passo só.
4. **Radianos e π no plotador:** o plotador atual só escreve números no eixo x. Ele precisa da opção de marcar múltiplos de π, que é a única mudança no código copiado. Os valores de seno e cosseno ficam só nos ângulos notáveis, como na apostila e na Física.
5. **Questões com figura 3D:** a figura da questão fica parada e em cavaleira. Se ela vier do PNG do banco, refaça em SVG; não use imagem embutida, a menos que seja foto da prova.
6. **Densidade:** o ciclo e a geometria espacial têm muitos termos novos (côngruos, redução, apótema, geratriz). Mantenha uma frase por caixa e cerca de 45 palavras por tela. O resto vai para as notas.
7. **Cronograma velho:** os 3 nomes de subcapítulo da seção 1.3 e a falta do campo `questoes` nos capítulos com mais de um bloco. Acerte antes da primeira parte.

---

## 6. Checklist de cada parte (Matemática do PISM II)

**Antes**
- [ ] Ler na apostila do PISM II os blocos "Teoria:" da parte, com todas as definições, exemplos, atenções e o resumo.
- [ ] Separar 3 questões (2 a 4):
  - Modelo PISM II do lote do subcapítulo;
  - ou oficial que sobrou dos blocos;
  - ou lote de fora (Modelo IF, Modelo Livros, exercício em sala), com o motivo nas notas.

  Uma delas testa a frase-armadilha. Nunca use gêmea nem `questoes-ae-*`, e não repita questão de outra parte ou de bloco (lista em `usadas.txt`).

**Arquivo**
- [ ] `aulas/matematica/pism2/<assunto>-<k>.html`; o bloco é `<capitulo>-pism[-k].html`.
- [ ] Cabeçalho com `"disciplina": "matematica", "curso": "PISM II"`, `assunto` igual ao `t` do cronograma, sem a palavra "aula".
- [ ] Comentário "Fonte" completo, no nível da Matemática do PISM I (cerca de 1.300 letras).

**Telas (de 14 a 20)**
- [ ] Capa com selo "Matemática · PISM II", "Assunto · Parte k de N", `h1`, `sub`, emblema com significado e notas de roteiro.
- [ ] "Para começar" com o gancho da apostila.
- [ ] Conteúdo com densidade mínima (cerca de 45 palavras por tela) e fórmula em `caixa-fundamental`.
- [ ] Exemplos com o nome e os números da apostila, uma linha por clique e verificação nas notas.
- [ ] Gráfico pelo `gm-figura`, ciclo pelo ajudante do grupo e sólido em cavaleira.
- [ ] Animação de conteúdo por JS (seção 4).
- [ ] Questões:
  - `data-nome` "Questão N · assunto curto";
  - rótulo "Questão N · Modelo PISM" (ou "· PISM II AAAA", "· Modelo IF", "· Modelo Livros", com "· discursiva");
  - sem `p.fonte` na Modelo;
  - exatamente um `certo`;
  - discursiva com a linha ✓ e `ul.itens`;
  - `.compacta` para enunciado longo e letra de pelo menos 22 px.
- [ ] `aside.resolucao` com:
  - `dados`;
  - passos de 20 a 35 letras (nenhum acima de 50);
  - `resposta` com "**Gabarito X.**";
  - "Destaque no quadro";
  - `erros`.

  Contas conferidas em Python.
- [ ] `aside.notas` em toda tela. Na questão: "Clique 1 tira o aviso de pausa… Clique 2: gabarito X." e "Modelo PISM II, lote …, m00k, MAT-nnnn".
- [ ] Resumo "O essencial" com a armadilha no último cartão.
- [ ] "A seguir" com o `h1` da próxima parte e o emblema dela. A última parte do capítulo anuncia "Questões do PISM".

**Conferência**
- [ ] `python3 build.py`, `python3 build.py --sistema ../quarks-gestao/slides` e `python3 scripts/verificar_tudo.py`.
- [ ] `medir.py` (palavras, passos, códigos e rótulos) e `zona.py` (câmera).
- [ ] Vídeo curto (Playwright) de cada animação nova.

---

## 7. Zona da câmera na Matemática do PISM I (rodado em 06/12/2026)
O `zona.py` rodou nos 61 arquivos de `saida/matematica/pism1/`, no último clique de cada tela, e acusou 16 arquivos e 23 telas. Conferi as piores com captura de tela (`z-*.png` na pasta do script):
- **Invasões reais da zona da câmera**: caixa `caixa-fundamental` à esquerda, descendo além de y = 720:
  - `conceito-funcao-2`, tela 5 ("Imagem e a notação f(x)"): a caixa vai até y = 783 e encosta na moldura da câmera. Na mesma tela, a linha do texto começa com vírgula (", g(3) = 5"), por quebra de linha antes da fórmula;
  - `conceito-funcao-1`, tela 3 ("O plano cartesiano"): até y = 750;
  - `poligonos`, tela 2 ("Para começar"): até y = 766.
- **Invasões pequenas** (1 a 23 px, a borda de fórmula ou de caixa): `conceito-funcao-2` t4, `conceito-funcao-3` t5, t7 e t11, `conjuntos-numericos-1` t9 e t12, `conjuntos-numericos-2` t8, `funcao-exponencial-2` t5, `pitagoras-1` t7, `pitagoras-2` t3 e `poligonos` t21.
- **Falsos alarmes:**
  - `equacoes-2grau-2` t5 e `quadrilateros` t21 acusam só o contêiner da largura toda, e o conteúdo está longe da câmera;
  - o "fora" de `conjuntos-1` t9, `funcao-afim-2` t10 e t11 e `funcao-quadratica-1` t10 e `-2` t7 são linhas de SVG cortadas pela própria figura.

**Lição para o PISM II:** na tela com caixa à esquerda embaixo, a caixa termina antes de y = 720 (use `top` menor ou a coluna da direita). Rode o `zona.py` em todo lote.

---

## 8. Falhas encontradas (fora do assunto; não corrigidas, porque este trabalho é só leitura)
- **Matemática do PISM I, zona da câmera** (seção 7): 3 telas com caixa invadindo a zona (`conceito-funcao-2` t5, `conceito-funcao-1` t3 e `poligonos` t2), mais cerca de 11 com 1 a 23 px. A `conceito-funcao-2` t5 também tem uma linha que começa com vírgula. Está no ar e precisa de correção numa branch.
- As 3 questões da `fisica/pism2/gases-3.html` sem código FIS- usam códigos QUI- de propósito (lote de Química sobre gases, explicado nas notas), então não são falha.
- O `cronograma.json` de `pism2/matematica` tem 3 nomes de subcapítulo diferentes dos da apostila e faltam nele os blocos novos de 08/11/2026 (seção 1.3). Ele é refeito junto com a aprovação do estudo.
- A apostila não tem `cap04`: a numeração vai de cap03 (Trigonometria) a cap05 (Geometria espacial). É só nome de arquivo, e o "Capítulo 5" está certo dentro dele. Fica como observação.
