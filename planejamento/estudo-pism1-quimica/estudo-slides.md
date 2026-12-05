# Estudo: slides de Química do PISM I (padrão, reaproveitamento e plano)

Data: 05/12/2026. É só estudo: nenhum arquivo dos repositórios foi editado e nenhum commit foi feito (a única escrita é este relatório). O `git status` do `quarks-aulas` e do `quarks-gestao` continuou limpo depois da verificação.

**Fontes usadas**
- `quarks-aulas`, branch `claude/nifty-hawking-xye2xh` (último commit 9be072b, "Matemática PISM I completa: 51 partes e 10 blocos"). **A Matemática do PISM I ficou pronta hoje**: ela é o padrão mais recente e entra na comparação ao lado da Física.
- `quarks-gestao` local na 42.2 ("Matemática do PISM I completa nos Slides"). O catálogo da gestão já tem `quimica/pism1/modelos-atomicos`.
- Apostila: `quarks-cerebro/apostilas/pism1/quimica/` (teoria refeita em 09/11/2026 a partir do livro de base; 18 subcapítulos, 77 blocos "Teoria:", cerca de 40,6 mil palavras, 70 exemplos, 56 figuras) e `plano.md` (fronteiras do PISM I).
- AE: `apostilas/ae/pism1/quimica/ordem.md` (26/10/2026), com os **acréscimos do dono** além do edital: modelo de Bohr (teoria do PISM III), tratamento de água logo depois de separação, eletronegatividade (teoria do PISM II) e número de oxidação (teoria do PISM II). Cada unidade do AE aponta a sua teoria na linha `Teoria:`.
- Questões: `apostilas/questoes/modelos/pism1/quimica/` e `apostilas/raio-x-provas.md` (seção "PISM I · Química": 77 oficiais, 55 objetivas e 22 discursivas, 29%).
- Regra de 05/12/2026 no `CLAUDE.md` do `quarks-aulas`: questões dos slides não precisam estar na apostila (Modelo do banco ou oficiais, código do banco na nota), gêmeas nunca, sem repetir questão entre partes e blocos.

**Correção do brief:** a Química do IF tem **25 partes + 5 blocos (30 arquivos)** e 11 `animacoes-*.js`, não 31 + 5.

---

## 1. O padrão medido

### 1.1 Números (todas as partes, por script)
Script: `/tmp/claude-0/s/833791140277/scratchpad/qui/medir.py`. "Palavras por tela" = texto visível das telas de conteúdo (sem capa, sem questões, sem notas, sem resolução, sem SVG; cada fórmula conta como 1). "Letras do passo" = texto do `li` de `ol.passos`, com a fórmula sem os comandos do LaTeX (por isso dá menos que os "36" do estudo da Matemática, que contava de outro jeito; a comparação entre colunas vale).

| | Química IF (`aulas/quimica/if`) | Física PISM I (`aulas/fisica/pism1`) | Matemática PISM I (`aulas/matematica/pism1`) | Química PISM I hoje |
|---|---|---|---|---|
| Arquivos | 25 partes + 5 blocos, 11 js, 23 nomes de animação | 60 partes + 11 blocos, 14 js, 79 nomes | 51 partes + 10 blocos, 14 js, 122 nomes | 1 parte, 1 js, 1 nome |
| Telas por parte | 12 a 16 (média 14,3) | 12 a 20 (16,1) | 14 a 23 (18,4) | **24** |
| Palavras por tela | **77** em média (24 a 163; mediana 75) | 65 (13 a 124) | 47 (9 a 99) | 62 (25 a 86) |
| Questões por parte | 2 a 3 (média 2,4) | 2 a 4 (3,0) | 3 a 4 (3,2) | 3 |
| Passos da resolução | 384, média 34 letras, máx. 58; **252 com título em negrito** | 1.231, média 22, máx. 60; 183 com título | 1.144, média 21, máx. 49; 49 com título | 15, média **57**, um de 86; **todos com título** |
| Rótulo da questão | "Questão N · IF Sudeste MG 2018" (42), bancas de fora (Mackenzie, UFV, UTFPR…), "Questão N · Modelo IF" (2); bloco "IF Sudeste MG 2017 · Questão 32" | "Questão N · Modelo PISM" (147), bloco "PISM I 2025 · Questão N" (46) e "· Discursiva N" (14), "Questão N · PISM I 2022" (6), "· Modelo Livros · discursiva" (6) | "Questão N · Modelo PISM" (117), bloco "PISM I AAAA · Questão N" (40) e "· Discursiva N" (12), "Modelo IF" (15), "Modelo Livros · discursiva" (8), "Exercício em sala" (2) | "Questão N · Modelo PISM" (3) |
| `data-nome` com o assunto ("Questão 2 · zero da afim") | 30 de 98 | 213 de 235 | **216 de 216** | 0 de 3 |
| Código do banco nas notas | **5 de 98** (QUI- só em `indicadores` e em 3 blocos) | 233 de 235 (faltam 2 em `fundamentos-pism`) | **216 de 216** | **0 de 3** |
| `p.fonte` visível | 2 | 3 (só texto de oficial) | 0 | 0 |
| Resolução, "Destaque no quadro" e `erros` | em todas | em todas | em todas | em todas |
| Discursivas | 0 | 32 | 29 | 0 |
| `.compacta` / `questao larga` | 0 / 0 | 18 / 3 | 21 / 0 | 0 / 0 |
| Enunciado abaixo de 22 px | **37** (até 15 px) | 26 | 7 | 0 |
| Partes com animação de JS (`data-anima`) | 21 de 25 (`acidos-2`, `oxidos-1`, `ligacao-covalente` e `indicadores` só com `@keyframes`) | 58 de 60 | 51 de 51 | 1 de 1, mais **SMIL** (`<animateMotion>`) |
| Comentário "Fonte" no topo | 203 a 448 letras (slides da professora + apostila IF) | 155 a 1.112 (média 518) | 469 a 1.956 (média **1.304**) | **156** |
| Telas sem `aside.notas` | 0 de 405 | 0 de 1.043 | 0 de 1.011 | 0 de 24 |

### 1.2 Como é a Química do IF
- **Feita a partir dos slides da professora** (Química IF 2026), completados com a apostila do IF. Por isso o "Fonte" cita "slides da professora, aula 07" e não os blocos da apostila.
- **Texto mais denso que a Física** (77 palavras por tela): caixas com duas frases, listas de 4 a 6 itens, tabelas de nomes (ácidos, sais, ânions).
- **Fórmulas químicas em texto** (H₂O, `<sub>`; 169 ocorrências), sem `\ce{}` do mhchem. A apostila usa `$\ce{…}$`; nos slides, o texto direto pesa menos e não depende do MathJax. Contas (densidade, massa atômica, A = Z + N) vão em `.contas .eq`.
- **Partes curtas** (12 a 16 telas) e **2 ou 3 questões**, quase todas oficiais do IF ou de outras bancas; o enunciado longo baixa a letra (até 15 px), em vez de usar `.compacta`.
- **Animações (11 arquivos, 23 nomes):**
  - `animacoes-atomo.js` (27 KB): `rearranjo`, `catodicos`, `lamina-ouro`, `zoom-ouro`, `espiral`, `bohr-salto`, `atomo` (o átomo montado com Z, A e elétrons por camada, usado em 7 telas);
  - `animacoes-estados.js`: `particulas` (sólido, líquido e gás; 12 telas);
  - `animacoes-materia.js`: `rede-3d`;
  - `animacoes-propriedades.js`: `afunda-flutua`, `solubilidade`;
  - `animacoes-separacao.js`: `decanta`, `funil`, `centrifuga`, `ima`, `destila`;
  - `animacoes-fenomenos.js` e `animacoes-reacoes.js`: `rearranjo` (**o mesmo nome está registrado em três arquivos**, com desenhos diferentes; cada parte lista um só arquivo, então hoje não colide);
  - `animacoes-tabela.js`: `enche` (camadas que se enchem), `tabela-monta`;
  - `animacoes-ligacoes.js`: `transfere` (o elétron que passa do metal para o ametal), `reticulo`;
  - `animacoes-acidos-bases.js`: `ions` (ionização e dissociação; 8 telas);
  - `animacoes-oxidos.js`: `chuvaacida`, `estufa`.

  Todas seguem `window.QuarksAnimacoes[nome] = {inicia, roda, zera}` e conferem `prefers-reduced-motion`.
- **Blocos "Questões do IF Sudeste":** 5 a 12 questões, `data-nome` "IF 2017 · Q32", rótulo "IF Sudeste MG 2017 · Questão 32".

### 1.3 O que a Química do PISM I deve copiar
**Da Física e da Matemática do PISM I (o "padrão atual"):**
1. **Rótulo:** "Questão N · Modelo PISM"; oficial na parte: "Questão N · PISM I 2022"; no bloco: "PISM I 2025 · Questão 12" e "PISM I 2025 · Discursiva 1". Exercício do livro de base: "Questão N · Modelo Livros" (ou "· Exercício em sala"), com "· discursiva" quando for o caso. Lote de outro curso: "Questão N · Modelo IF" (ou "Modelo PISM II/III", dito nas notas).
2. **Código nas notas, sempre:** "Modelo PISM I, lote pism1-quimica-modelos-atomicos, m009, QUI-0638". Lote de fora: diga por quê. Oficial: "Questão oficial do PISM I 2024, q17, QUI-nnnn".
3. **`data-nome` com o assunto:** "Questão 1 · o que Thomson explica". No bloco: "PISM I 2024 · Questão 17".
4. **Passos curtos (cerca de 25 letras na medida acima; nenhum acima de 60), sem título em negrito**, um por linha de quadro. Conversão de unidade e troca de fórmula em linha própria.
5. **Comentário "Fonte" completo** (como a Matemática): seção da apostila, cada bloco "Teoria:", o nome e os números de cada exemplo e atenção, e cada questão com lote, m00k, código e gabarito, mais a lista das animações.
6. **Capa com notas de roteiro** e emblema que significa algo; "A seguir" com o emblema do assunto seguinte.
7. **Frase-armadilha** da parte numa caixa "Atenção" ou "Na prova", **testada por uma questão** (dito nas notas).
8. **Exemplos com o nome e os números da apostila**, dito nas notas ("Exemplo 'A palha de aço que engorda' da apostila").
9. **Molde de discursiva** (Física e Matemática): `ul.itens` com a), b), c), uma linha-resposta `<li data-passo="2" data-em="2:certo"><b>✓</b>…`, resposta "(Discursiva: sem letra.)", `erros` por item e o critério sugerido nas notas. **Indispensável:** 22 das 77 oficiais de Química do PISM I são discursivas.
10. **`.compacta` ou `questao larga`** para enunciado longo, com letra de pelo menos 22 px (nada dos 15 a 19 px do IF).
11. **3 questões por parte** (2 a 4) e **animação de JS em toda parte**, num arquivo por grupo de assuntos na pasta `aulas/quimica/pism1/`.

**Da Química do IF, manter:**
- as fórmulas em texto (H₂O, Fe³⁺, setas →) e as contas em `.contas .eq`;
- os desenhos e as animações de partículas (é o que a Química tem de mais forte);
- **a densidade média, mas puxada para baixo**: alvo de cerca de 60 a 65 palavras por tela (a Física), não as 77 do IF.

---

## 2. A parte pronta: `aulas/quimica/pism1/modelos-atomicos.html`

Feita em 28/10/2026 (antes da teoria nova de 09/11/2026), com a resolução do professor acrescentada em 12/11 (A24) e o rótulo "Modelo PISM" em 05/12. **Está no ar na gestão** (catálogo: `quimica/pism1/modelos-atomicos`, "Parte única").

**O que já está no padrão**
- Cabeçalho válido e casado com o cronograma (`assunto` "Estrutura atômica" = capítulo; `titulo` "Modelos atômicos" = subcapítulo; "Parte única").
- Notas em todas as 24 telas; gancho "Para começar" igual ao da apostila; resumo "O essencial"; "A seguir" com emblema próprio (Bohr).
- Rótulo "Questão N · Modelo PISM"; nenhum `p.fonte` na Modelo; resolução com `dados`, `resposta`, "Destaque no quadro" e `erros`; um `2:certo` por questão.
- Animação de JS de conteúdo (`folha-de-ouro`, em `animacoes-modelos.js`, com `prefers-reduced-motion`), dois exemplos com contas uma linha por clique, o exemplo "O tamanho do vazio" com os números da apostila.
- A frase-armadilha existe (tela 12: "a maioria passou reto, logo Thomson estava certo").

**O que falta ou está fora do padrão atual**
1. **Código do banco:** nenhum QUI- nas notas. As três questões são m009 (QUI-0638), m004 (QUI-0633) e m008 (QUI-0637).
2. **`data-nome`** só "Questão 1/2/3", sem o assunto.
3. **Passos longos e com título** (média de 57 letras, um de 86, os 15 com `<b>título</b>`): fora do molde atual de uma linha curta por passo.
4. **"Fonte" curto** (156 letras): não cita blocos, exemplos nem códigos.
5. **Conteúdo da apostila nova que não está nos slides:**
   - Demócrito e Aristóteles (o programa cobra "história e filosofia da ciência");
   - exemplo **"A palha de aço que engorda"** (o único exemplo de Dalton na apostila);
   - Goldstein e os **raios canais**, que levam ao **próton** (está no resumo da apostila);
   - **radioatividade**: Becquerel, os Curie e as emissões **alfa, beta e gama** entre placas (figura da apostila);
   - Chadwick como resposta à pergunta "por que o núcleo não se desfaz?" (força nuclear).
6. **Exemplo fora da fronteira do PISM I:** a tela 7 ("Quanto oxigênio? Quanta água?") faz conta com a **lei de Proust**, que o `plano.md` põe no Módulo II (no PISM I, Proust só é citado como fato histórico). Ela também não é exemplo da apostila (é a ideia da Modelo m007). Troque pela "palha de aço".
7. **Animação em SMIL na tela 17** (`<animateMotion>` dos três elétrons): roda o tempo todo, mesmo com a tela fechada, e **não para com `prefers-reduced-motion`** (o motor só desliga animações de CSS). Contra a regra das animações. Passe para JS (a `atomo` ou a `espiral` do IF servem de base) ou para CSS.
8. **Animações que o IF já tem e a parte não usa:** `catodicos` (o feixe desviando), `rearranjo` (Dalton) e `zoom-ouro` (a folha por dentro). As telas 6 e 9 são SVG parados com `data-passo`.
9. **Questões:** a Q3 (m008) repete a conta do exemplo "O tamanho do vazio" com outros números, e nenhuma questão testa a frase-armadilha. Troque a Q3 pela **m006** ("o que o modelo de Thomson previa") e ponha uma **discursiva** (m005, m007 ou m010) para estrear o molde.
10. **Tamanho:** 24 telas, a maior parte do curso (Física até 20, Matemática até 23). Com o que falta da apostila (2.1 tem cerca de 2.000 palavras, 1,7 parte na régua da Matemática), ela passaria de 28 telas. O IF dividiu o mesmo assunto em 2 partes.

**Recomendação:** dividir em 2 partes, como o IF, e refazer no padrão atual:
- `modelos-atomicos.html` vira **"Modelos atômicos · Parte 1 de 2"**, título "Dalton e Thomson" (história, Dalton, palha de aço, raios catódicos, raios canais e próton). O nome do arquivo fica (já está na gestão).
- `modelos-atomicos-2.html` (novo), **"Parte 2 de 2"**, título "Rutherford e o núcleo" (radioatividade, folha de ouro, vazio, Chadwick, "não é um sistema solar", os três modelos e "como a prova cobra").
- Antes, o cronograma ganha a segunda entrada "Modelos atômicos" (ver 4.2). Sem isso, a verificação falha.

---

## 3. Cronograma × apostila e o reaproveitamento do IF

### 3.1 O cronograma atual de `pism1/quimica`
5 capítulos e 26 partes (só `modelos-atomicos` "pronto"), na ordem do AE de 26/10/2026. Três diferenças com a apostila de 09/11:
- **4 itens sem teoria na apostila do PISM I**, que são acréscimos do dono no AE: Modelo atômico de Bohr (2 partes; teoria em `pism3/quimica/cap02`, 2.1), Eletronegatividade (1; `pism2/quimica/cap02`, 2.5), Número de oxidação (1; `pism2/quimica/cap03`, 3.7 › Cálculo do Nox) e Tratamento de água (1; está na apostila, mas como bloco de 13.1 Química ambiental).
- **Nomes diferentes dos da apostila e do banco** (campo Subcapítulo): "Estados físicos **da matéria**" (banco: "Estados físicos"), "Número atômico e **número** de massa" ("Número atômico e de massa"), capítulo "Matéria **e suas** transformações" ("Matéria e transformações"). A Matemática adotou os nomes da apostila e do banco.
- **Tamanho:** 26 partes para cerca de 40,6 mil palavras e 70 exemplos. Na régua da Matemática do PISM I (cerca de 1.160 palavras de apostila por parte), dá **35 partes** só com a apostila, e **cerca de 40** com Bohr, eletronegatividade e Nox (tabela abaixo).
- Tensão a decidir: a apostila nomeia os oxiácidos **"sem Nox"** (pela contagem de oxigênios), mas o AE abre Funções inorgânicas com uma unidade de Nox. Se a parte de Nox ficar, as partes de Ácidos, Bases e Sais podem usar o Nox (como o IF faz em "Exemplo: Nox do enxofre"); se não, seguem a apostila.

A estrutura definitiva é do `estudo-edital.md`; a coluna "Partes" abaixo é a régua deste estudo.

### 3.2 Reaproveitamento por subcapítulo
"Aproveitar" = copiar e adaptar a figura ou o código para `aulas/quimica/pism1/`; texto, exemplos e números saem da apostila do PISM I. "Muda pelo nível" = o que o IF traz e o PISM I não cobra (sai) ou o que o PISM I traz a mais (entra), pelo `plano.md`.

**Cap. 1 Matéria e transformações (9 partes)**

| Subcapítulo (apostila) | Partes | IF do mesmo assunto | Aproveitar | Muda pelo nível |
|---|---|---|---|---|
| 1.1 Estados físicos (3.625 palavras, 7 blocos, 5 exemplos) | 3 | `estados-1`, `estados-2`, `propriedades-1`, `propriedades-2` | `particulas` (estados e mudanças), `afunda-flutua` (densidade), o gráfico de aquecimento | **Entra:** "Matéria e energia", PF/PE e estado a uma temperatura, densidade com 3 exemplos (que metal, volume, frasco de mercúrio). **Sai:** propriedades organolépticas, dureza, ductilidade e "funcionais" do IF |
| 1.2 Substâncias e misturas (1.953, 4, 4) | 2 | `substancias-misturas` | `rede-3d`, o "mapa da matéria", contagem de fases | **Sai:** a palavra **alotropia** (fora do programa; O₂ e O₃ só citados). **Entra:** "Lendo um modelo de partículas" |
| 1.3 Separação de misturas (2.325, 5, 2) | 2 | `separacao-1`, `separacao-2` | `decanta`, `funil`, `centrifuga`, `ima`, `destila` (todas) | **Entra:** análise imediata (ideia), cristalização, sublimação e extração. Levigação do IF: só se a apostila citar |
| Tratamento de água (bloco de 13.1, 514 palavras) | 1 | `separacao-2` (telas "Tratamento de água" e "esgoto") | o desenho da estação; animação nova das etapas (floculação, decantação, filtração, cloração) | **Entra:** "operação × processo" (exemplo da apostila). Esgoto: só se a apostila trouxer |
| 1.4 Fenômenos físicos e químicos (1.535, 4, 2) | 1 | `fenomenos` | `rearranjo` (versão de `animacoes-fenomenos.js`) | **Entra:** "Misturar ou reagir" (exemplo "O ímã decide") |

**Cap. 2 Estrutura atômica (11 partes)**

| Subcapítulo | Partes | IF | Aproveitar | Muda pelo nível |
|---|---|---|---|---|
| 2.1 Modelos atômicos (1.997, 3, 2) | 2 (seção 2) | `modelos-1` | `catodicos`, `rearranjo`, `zoom-ouro` (`animacoes-atomo.js`); a `folha-de-ouro` do PISM I já existe | **Entra:** raios canais, radioatividade (α, β, γ), Chadwick. **Sai:** nada |
| Modelo atômico de Bohr (acréscimo do AE; teoria do PISM III, 2.1) | 2 | `modelos-2` (inteira) | `espiral` (o elétron que cairia), `bohr-salto`, `atomo`; teste de chama e fogos | Nível do **PISM III** dado a quem está no PISM I: só o qualitativo (níveis, salto, absorção e emissão, espectro de linhas, teste de chama). Saltos de energia do hidrogênio com conta: avaliar com o dono |
| 2.2 Número atômico e de massa (2.439, 4, 5) | 2 | `numero-atomico` | `atomo` (monta Z, A e elétrons) | **Entra:** isoeletrônicos, "Isótopos com incógnita", **massa atômica como média ponderada** (2 exemplos), unidade u |
| 2.3 Distribuição eletrônica (2.548, 5, 5) | 2 | `distribuicao-eletronica` | `enche` (camadas), o diagrama de Pauling | **Entra:** íons por subníveis (Fe²⁺, Fe³⁺: o 4s sai antes do 3d), ordem de energia × geométrica. **Sai:** **cerne do gás nobre** ([Ar]), exceções (Cr, Cu), números quânticos |
| 2.4 Tabela periódica (2.678, 5, 4) | 2 | `tabela-periodica` | `tabela-monta`, o "quadrinho" do elemento | **Entra:** tríade de Döbereiner, regra g = eᵥ + 10, nomes e símbolos. **Sai:** "Propriedades" periódicas do IF (ficam para Eletronegatividade ou o PISM II) |
| Eletronegatividade (acréscimo do AE; teoria do PISM II, 2.5) | 1 | não há | base da `tabela-monta` para uma animação nova (a seta que cresce para o flúor) | Só eletronegatividade e a variação na tabela; "eletronegatividade e tipo de ligação" pode ligar com o cap. 3 |

**Cap. 3 Ligações químicas (5 partes)**

| Subcapítulo | Partes | IF | Aproveitar | Muda pelo nível |
|---|---|---|---|---|
| 3.1 Ligação iônica (2.073, 5, 4) | 2 | `ligacao-ionica` | `transfere`, `reticulo` | **Sai:** a **regra do octeto formal** (Módulo II; no PISM I a estabilidade do gás nobre é só o motivo da valência). **Entra:** "Da distribuição à fórmula", x·q꜀ = −y·qₐ |
| 3.2 Ligação covalente (1.843, 4, 4) | 2 | `ligacao-covalente` (sem animação de JS) | os desenhos das fórmulas estruturais; animação nova do par compartilhado | **Sai:** Lewis e dativa (Módulo II). **Entra:** valência L = 8 − eᵥ, HCl que forma íons em água |
| 3.3 Ligação metálica (1.684, 3, 3) | 1 | não há | animação nova do "mar de elétrons" (pode partir do `reticulo`) | Tudo novo: propriedades dos metais, ligas e quilates (2 exemplos) |

**Cap. 4 Funções inorgânicas (12 partes)**

| Subcapítulo | Partes | IF | Aproveitar | Muda pelo nível |
|---|---|---|---|---|
| Número de oxidação (acréscimo do AE; teoria do PISM II, 3.7 › Cálculo do Nox) | 1 | não há (o IF usa Nox dentro de `acidos-2` e `bases`) | animação nova (a soma das cargas que zera) | Só o cálculo do Nox; oxirredução fica no PISM II |
| 4.1 Ácidos (2.254, 5, 4) | 2 | `acidos-1`, `acidos-2` | `ions` (ionização), as tabelas de nomes | **Sai:** **força dos ácidos** e "força pela fórmula" (Módulo III), ionização em etapas, ácido fosforoso. Nomes **sem Nox** pela apostila (ver 3.1) |
| 4.2 Bases (1.799, 5, 4) | 2 | `bases` | `ions` (dissociação) | **Sai:** força e solubilidade das bases (Módulo III). **Entra:** "Ácidos e bases lado a lado", antiácido no estômago |
| 4.3 Sais (2.297, 4, 6) | 2 | `sais`, `combustao-neutralizacao` (2ª metade) | `ions`, as tabelas de ânions | **Sai:** classificação dos sais (fora do programa). **Entra:** **sais solúveis e insolúveis** (tabela de solubilidade, apoia a dupla troca) |
| 4.4 Óxidos (2.572, 5, 5) | 2 | `oxidos-1`, `oxidos-2` | `chuvaacida` | **Sai:** anfóteros, peróxidos e superóxidos (fora); **efeito estufa** (`estufa`: Módulo III). **Entra:** "Ácido, base, sal ou óxido", "A estátua de mármore" |
| 4.5 Reações inorgânicas (3.652, 6, 5) | 3 | `reacoes`, `combustao-neutralizacao` | `rearranjo` (versão de `animacoes-reacoes.js`), balanceamento | **Entra:** síntese e análise, **simples troca** (só a ideia qualitativa) e **dupla troca** ("Vai reagir?"), reações das funções. Combustão: só se a apostila citar |

**Cap. 5 Estequiometria e ambiente (3 partes)**

| Subcapítulo | Partes | IF | Aproveitar | Muda pelo nível |
|---|---|---|---|---|
| 5.2 Leis ponderais (1.742, 3, 4) | 2 | `leis-ponderais` | `rearranjo` | **Sai:** **lei de Proust** e as regras de três dela (Módulo II). **Entra:** "Conservação dos átomos pelo modelo de Dalton" |
| 13.1 Química ambiental (1.055 sem o tratamento, 2 blocos) | 1 | `oxidos-2` (só "Um poluente, um problema") | animação nova do ciclo da água | Composição do ar, da água e do solo; ciclo da água e intervenção humana ("Gramado ou asfalto") |

Total: 9 + 11 + 5 + 12 + 3 = **40 partes** (35 sem Bohr, Eletronegatividade e Nox). Os pontos mais incertos: Estados físicos (3 ou 4), Reações inorgânicas (3), Ligação metálica e Leis ponderais (1 ou 2).

**Como reaproveitar os scripts (igual à Matemática):**
- Não liste `../if/animacoes-*.js` no cabeçalho (o `scripts` é lido em relação à pasta da parte): mudar o IF mudaria o PISM I sem ninguém ver. A Matemática e a Física não fazem isso.
- Copie para `aulas/quimica/pism1/` só o que for usar, com **um prefixo novo nas chaves** (sugestão: `q1-`), porque o IF já registra `rearranjo` em três arquivos diferentes. Sugestão de arquivos: `animacoes-materia.js` (partículas, rede, densidade), `animacoes-separacao.js`, `animacoes-modelos.js` (já existe: acrescente catódicos, raios canais, radiações, zoom do ouro), `animacoes-bohr.js`, `animacoes-atomo.js` (o átomo montado, camadas, tabela), `animacoes-ligacoes.js`, `animacoes-funcoes.js` (íons, Nox), `animacoes-reacoes.js`, `animacoes-ambiente.js`.

### 3.3 Questões (resumo; o detalhe é do `estudo-questoes.md`)
- **Modelo PISM I:** um lote de 10 por subcapítulo (30 em Química ambiental) e lotes de nível `-n1-a/-b`, `-n2-a/-b`: de 50 (Ligação metálica) a 90 por subcapítulo. Mais 26 "exercício em sala" (`sala-q1cNN`) e 308 Modelo Livros (`ex-q1cNN`) do livro de base, sem gêmeas.
- **Sem lote Modelo PISM I:** Bohr (há `pism3-quimica-modelos-atomicos-n1-*` e `if-quimica-modelos-atomicos`), Número de oxidação (`pism2-quimica-oxirreducao-e-numero-de-oxidacao-n1-*`), Eletronegatividade (`pism1-quimica-propriedades-periodicas` trata mais de raio e energia de ionização; há `pism2-quimica-propriedades-periodicas-n1-*`). Pela decisão de 05/12, usar esses lotes com o motivo nas notas. Os `questoes-ae-*` são do Portal e não entram.
- **Oficiais:** 77 (2016 a 2026). Fora da teoria do PISM I: Forças intermoleculares (3) e Geometria molecular (1); Propriedades periódicas (3) cabem na parte de Eletronegatividade, se ela ficar. Estimativa de **10 a 11 blocos** de 5 a 6 questões: Matéria 3 (21 oficiais), Estrutura atômica 3 (21), Ligações 2 (13), Funções inorgânicas 2 (11), Estequiometria e ambiente 1 (7).

---

## 4. Build e verificação (rodados em 05/12/2026)

- `python3 build.py --check` (37 s): **"ok: saida/ bate com o build"** e **"ok: os slides da gestão batem com o build"**.
- `python3 scripts/verificar_tudo.py`: **tudo certo, 1 aviso.**
  - `ok` build.py --check;
  - `ok` regras das partes (252 partes: cabeçalho, cronograma, cor, capas, `data-nome`, molde das questões, gabarito, resolução, palavra "aula");
  - `ok` `node --check` em 58 scripts, nome masculino, sem conflitos e sem segredos;
  - aviso: 4 pendências conhecidas antigas (`fisica/if/eletricidade-questoes-if` e `matematica/if/estatistica-questoes-if` sem "A seguir"; `quimica/if/leis-ponderais` com 2 questões sem alternativas).
- `git status` limpo nos dois repositórios depois das duas conferências.

### 4.1 Como as partes de `pism1/quimica` serão casadas (`lugar_no_plano`, `build.py` linha 253)
- A chave é `CURSOS[meta.curso] + "/" + meta.disciplina` → `pism1/quimica` (`"curso": "PISM I"`, `"disciplina": "quimica"`).
- **Parte com "Parte k de N":** o `assunto` tem de ser **exatamente** o `t` do subcapítulo no cronograma; casa com a k-ésima entrada com esse `t`, procurando nos capítulos em ordem. Ex.: `"assunto": "Distribuição eletrônica", "parte": "Parte 2 de 2"` → 2ª entrada "Distribuição eletrônica".
  - Se o cronograma mudar de nome (ex.: "Estados físicos da matéria" → "Estados físicos"), o `assunto` das partes acompanha, e a mudança do cronograma vem **antes** da primeira parte; senão a verificação falha ("não foi achada") e o `--sistema` põe a parte em "Outros".
- **Parte única:** `assunto` = nome do **capítulo**, `titulo` = nome do **subcapítulo**, `parte` = "Parte única". É o caso atual de `modelos-atomicos` ("Estrutura atômica" / "Modelos atômicos"). Se o capítulo for renomeado, o cabeçalho dela muda junto.
- **Bloco:** `assunto` = capítulo, `parte` = "Questões do PISM" ou "Questões do PISM · Parte k de N", `titulo` = "Questões do PISM". Sem o campo `questoes` no capítulo, todo bloco cai no item único `"pism"` e o "Parte k" é ignorado; com 2 ou mais blocos, o capítulo precisa de `questoes: [{q: [...]}, …]`, e o `sub` de cada questão tem de ser o `t` do subcapítulo (o catálogo mostra a cobertura por ele).
- Nomes de subcapítulo repetidos em capítulos diferentes confundiriam a busca; na lista acima todos são únicos.

### 4.2 O que preparar antes da primeira parte
1. **Cor:** nada a fazer. `[data-disc="quimica"]` já existe em `motor/aula.css` (`--d` #6551D1, `--d-forte` #5340B8, `--d-escura` #3A2196, a mesma das figuras da apostila, `--d-clara` #EFEBFF).
2. **Pasta e cabeçalho:** `aulas/quimica/pism1/` já existe; cabeçalho `"disciplina": "quimica", "curso": "PISM I"`.
3. **`cronograma.json` de `pism1/quimica` reescrito** (decisões abaixo): cerca de 40 partes, nomes da apostila e do banco, duas entradas "Modelos atômicos", e o campo `questoes` nos capítulos com mais de um bloco.
4. **`planejamento/questoes-pism1.md`:** uma seção "Química" (blocos e sobras), como a Física e a Matemática.
5. **`planejamento/cronograma.html`:** hoje bate com o JSON (conferido por script: mesmas partes e mesmos "pronto" em todos os cursos). Atualizar junto com o cronograma novo.
6. **Catálogo da gestão:** depois de cada lote, `python3 build.py --sistema ../quarks-gestao/slides`, commit nos dois repositórios; as partes aparecem quando a gestão for publicada (subir `APP_VERSAO`).
7. **A verificação ainda NÃO confere:** código do banco nas notas, rótulo, tamanho dos passos, letra mínima, zona da câmera, SMIL e animação citada sem registro. Confira à mão e com o Playwright (`executable_path="/usr/bin/google-chrome"`, `window.QuarksSlides.mostra(i, passo)`).

---

## 5. Checklist de cada parte e ordem de trabalho

### Checklist (Química do PISM I)
**Antes**
- [ ] Ler na apostila do PISM I os blocos "Teoria: …" da parte (para Bohr, Eletronegatividade e Nox: a teoria indicada na unidade do AE), com definições, exemplos, atenções, "dica" e "O essencial". Conferir a fronteira no `plano.md` ("O que fica fora do PISM I").
- [ ] Separar 3 questões (2 a 4): Modelo PISM I do lote do subcapítulo (base ou `-n1/-n2`), oficial que sobrou dos blocos, ou Modelo Livros / Exercício em sala / lote de outro curso, com o motivo. Uma delas testa a frase-armadilha; pelo menos uma discursiva a cada duas partes. Nunca gêmea, nunca `questoes-ae-*`, nunca questão de outra parte ou de bloco.

**Arquivo**
- [ ] `aulas/quimica/pism1/<assunto>-<k>.html` (bloco: `<capitulo>-pism[-k].html`). Não renomeie o que já está no ar.
- [ ] Cabeçalho `<!--aula {"disciplina":"quimica","curso":"PISM I","assunto":"<t do cronograma>","parte":"Parte k de N","titulo":"…","scripts":[…]} -->`, sem a palavra "aula" nos campos.
- [ ] Comentário "Fonte" completo: seção, blocos, nome e números de cada exemplo e atenção, cada questão com lote, m00k, QUI- e gabarito, e as animações.

**Telas (de 14 a 19)**
- [ ] Capa: "Química · PISM I", "Assunto · Parte k de N", `h1`, `sub`, emblema com significado e notas de roteiro.
- [ ] "Para começar" com o gancho da apostila.
- [ ] Conteúdo com densidade média (cerca de 60 a 65 palavras por tela): título curto, no máximo duas frases por caixa, definição em `caixa-fundamental`, revelação por `data-passo`. Fórmulas químicas em texto (H₂O, Fe³⁺); contas em `.contas .eq`.
- [ ] Exemplos da apostila, com os mesmos números, uma linha por clique, `pilula-resposta` e o nome do exemplo nas notas.
- [ ] Toda parte com animação de conteúdo em JS (pasta do curso, prefixo `q1-`, `data-anima` e `data-anima-passo`, `prefers-reduced-motion`, só na tela ativa, lenta, nada na zona da câmera). **Nada de SMIL.**
- [ ] Questões: `data-nome` "Questão N · assunto curto"; rótulo do item 1.3; sem `p.fonte` na Modelo; exatamente um `2:certo`; discursiva no molde (✓, `ul.itens`); `.compacta` ou `questao larga`; letra de pelo menos 22 px.
- [ ] `aside.resolucao`: `dados`; passos curtos (nenhum acima de 60 letras), sem título; `resposta` com "**Gabarito X.**" (ou "(Discursiva: sem letra.)"); "Destaque no quadro"; `erros`. Contas conferidas uma a uma (massa atômica, densidade, balanceamento: de preferência em Python).
- [ ] `aside.notas` em toda tela; na questão: "Clique 1 tira o aviso de pausa… Clique 2: gabarito X." e "Modelo PISM I, lote …, m00k, QUI-nnnn."
- [ ] Resumo "O essencial" vindo da apostila.
- [ ] "A seguir · Assunto · Parte k de N" com o `h1` da próxima parte e um emblema dela; a última parte do capítulo anuncia "Questões do PISM"; o bloco anuncia a 1ª parte do capítulo seguinte.

**Conferência**
- [ ] `python3 build.py`, `python3 build.py --sistema ../quarks-gestao/slides` e `python3 scripts/verificar_tudo.py`.
- [ ] Playwright: zona da câmera (nada abaixo de y = 720 à esquerda de x = 620) no último clique de cada tela e um vídeo curto de cada animação.

### Como foram feitos os lotes da Física e da Matemática (pelo `git log`)
- **Física (05/12/2026), 12 commits:** primeiro os Fundamentos ajustados ao padrão; depois 1 a 3 subcapítulos por commit (Conceitos e MU; MUV e Queda livre; Circular e os 3 blocos da Cinemática; Gráficos e Lançamentos; Trabalho e Energia; Impulso, Colisões e os 4 blocos de Energia; Estática e o bloco; Newton, Atrito e Força elástica; Plano inclinado, Centrípeta, Gravitação e os 2 blocos da Dinâmica). Os blocos entram no commit em que o capítulo fecha.
- **Matemática (05/12/2026), 10 commits:** (0) cronograma com 51 partes e 10 blocos e a lista de questões dos blocos e sobras, num commit só; (1) uma primeira parte sozinha (Inequação-produto), que serviu de molde; (2 a 8) lotes por capítulo, com os blocos de cada um; (9) "completa": cronograma marcado "pronto" e saída gerada.

### Ordem de trabalho proposta (cada lote conferido antes do próximo)
0. **Preparação, num commit só:** decisões do dono (seção 7); `cronograma.json` novo; seção "Química" em `questoes-pism1.md`; `cronograma.html`; copiar e renomear (prefixo `q1-`) os scripts-base do IF.
1. **Lote 1, molde: Modelos atômicos (2 partes)** refeitas no padrão (seção 2). Estreia a discursiva, os códigos, os passos curtos e as animações em JS.
2. **Lote 2, Estrutura atômica:** Bohr (2), Número atômico e de massa (2), Distribuição eletrônica (2), Tabela periódica (2), Eletronegatividade (1); depois, os 3 blocos. É o capítulo que mais aproveita o IF (`animacoes-atomo.js`, `animacoes-tabela.js`) e tem as discursivas de Pauling (2016, 2017).
3. **Lote 3, Matéria:** Estados físicos (3), Substâncias e misturas (2).
4. **Lote 4:** Separação (2), Tratamento de água (1), Fenômenos (1); depois, os 3 blocos de Matéria.
5. **Lote 5, Ligações:** iônica (2), covalente (2), metálica (1), com os 2 blocos.
6. **Lote 6, Funções I:** Nox (1), Ácidos (2), Bases (2), Sais (2).
7. **Lote 7, Funções II:** Óxidos (2), Reações inorgânicas (3), com os 2 blocos.
8. **Lote 8:** Leis ponderais (2), Química ambiental (1) e o bloco; ao fim, cronograma "pronto", registro no cérebro e publicação da gestão quando o dono autorizar.

Também dá para seguir a ordem do AE desde o início (Matéria primeiro). Começar por Estrutura atômica aproveita a parte que já existe como molde e o capítulo com mais animação pronta no IF.

---

## 6. Falhas encontradas no caminho (não corrigidas: este trabalho é só leitura)
1. **`aulas/quimica/pism1/modelos-atomicos.html`:**
   - sem código QUI- nas notas (as três questões são QUI-0638, QUI-0633 e QUI-0637);
   - animação em SMIL na tela 17, que não respeita `prefers-reduced-motion` nem a regra "só a tela aberta se move";
   - exemplo com a lei de Proust (tela 7), que o `plano.md` põe no Módulo II;
   - está atrás da apostila de 09/11/2026 (seção 2, item 5).
2. **Química do IF sem código do banco:** 93 das 98 questões não têm QUI- nas notas (a regra de 05/12/2026 pede "sempre com o código do banco na nota"). 37 enunciados com letra abaixo de 22 px (até 15 px).
3. **`aulas/fisica/pism1/fundamentos-pism.html`:** ainda 2 questões sem código FIS- nas notas (o `mu-1`, apontado no estudo da Matemática, já foi corrigido no 749ad02).
4. **`rearranjo` registrado em três arquivos do IF** (`animacoes-atomo.js`, `animacoes-fenomenos.js`, `animacoes-reacoes.js`) com desenhos diferentes. Hoje não colide (cada parte lista um arquivo), mas é armadilha para quem copiar.
5. **`apostilas/pism1/quimica/plano.md`** ainda diz "Plano não aprovado pelo dono" no topo, embora a decisão de 09/11/2026 diga "aprovada direto"; a tabela de status também descreve os blocos de 12/10 (a própria nota avisa que é histórico). Inconsistência só de texto, no cérebro.
6. **Brief:** a Química do IF tem 25 partes + 5 blocos, não 31 + 5.

---

## 7. Decisões do dono
- ❌ **Bohr, Eletronegatividade e Nox nos slides do PISM I** (acréscimos seus no AE de 26/10, com teoria do PISM III e do PISM II)? Recomendo **manter** (2 + 1 + 1 partes, teoria da unidade do AE, só o qualitativo em Bohr) e decidir se as partes de Ácidos e Bases usam o Nox (recomendo: sim, se a parte de Nox ficar antes delas).
- ❌ **Cerca de 40 partes** (no lugar de 26) e **10 a 11 blocos** "Questões do PISM", com os nomes de subcapítulo da apostila e do banco ("Estados físicos", "Número atômico e de massa", "Matéria e transformações")? Recomendo **sim**.
- ❌ **Modelos atômicos em 2 partes**, refeitas no padrão atual e com a teoria nova (o arquivo `modelos-atomicos.html` vira a Parte 1 e entra `modelos-atomicos-2.html`)? Recomendo **sim**.
- ❌ **Ordem dos lotes:** começar por Estrutura atômica (recomendado) ou seguir a ordem do AE (Matéria primeiro)?
- ❌ Diga **"pode corrigir"** para eu pôr os códigos QUI- nas notas da Química do IF e os 2 FIS- que faltam em `fundamentos-pism`, numa branch.
