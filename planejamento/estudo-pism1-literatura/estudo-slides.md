# Estudo: slides de Literatura do PISM I (padrão, pontos próprios e plano)

Data: 12/12/2026. É só estudo: nenhum arquivo dos repositórios foi editado e nenhum commit foi feito (a única escrita é este relatório e os scripts de medida na pasta de rascunho). Não rodei o `verificar_tudo.py` porque outra sessão estava fazendo commits no `quarks-aulas` enquanto eu lia (o HEAD passou de 5339e1a para 695a43b durante o estudo).

**Fontes usadas**
- `quarks-aulas`, branch `claude/determined-brahmagupta-u5ifv4` (HEAD 695a43b, "Literatura só fora do IF; disponível para o PISM"). Comparação: **Português do IF** (`aulas/portugues/if`, 39 partes e 9 blocos, prontos em 12/12/2026, o único Português que existe) e **Física, Química e Matemática do PISM I** (todas completas).
- `quarks-gestao`: `fonte/app85.js` (`SL_COR`, cor da Literatura) e `slides/catalogo.json` (hoje sem Literatura).
- Cérebro, Literatura do PISM I:
  - apostila `apostilas/pism1/literatura/` (`plano.md`, cap01, cap02, cap03, cap05, cap06, cap11; cerca de 12,5 mil palavras sem o Barroco retirado);
  - **teoria do Portal** `apostilas/pism1/literatura/portal/lit01` a `lit13` (12 e 13/11/2026, revisada pelo dono; cerca de 48,8 mil palavras e 78 exemplos). É a trilha organizada pelo programa;
  - programa `apostilas/programas/literatura-pism.txt` (Módulo I, linhas 62 a 78);
  - `apostilas/raio-x-provas.md` (seção "PISM I · Literatura");
  - questões: `apostilas/questoes/oficiais/pism1/*/dia2-literatura.md` e `apostilas/questoes/modelos/pism1/literatura/`;
  - regra de direitos de `apostilas/pism3/literatura/portal/scripts/TRILHA.md`.
- Medidas por script: `planejamento/estudo-pism1-literatura/scripts/medir.py` (HTML) e `planejamento/estudo-pism1-literatura/scripts/leitura_pw.py` (Playwright, com as 157 telas de leitura do Português do IF abertas no navegador). Resultados em `/tmp/claude-0/s/624059285805/scratchpad/lit/medidas.txt` e `/tmp/claude-0/s/624059285805/scratchpad/lit/leitura.json`.

**Correções do brief**
1. **Não existe `aulas/portugues/pism1/`.** O cronograma tem `pism1/portugues` (21 partes planejadas), mas nenhuma está feita. O padrão do Português é só o do IF.
2. **`build.py` já tem "literatura" em `DISCIPLINAS`, e isso está commitado** (d6a2c72 e 695a43b, no `main` também). A biblioteca da gestão só mostra uma disciplina que tenha plano ou parte. Por isso a Literatura aparece sozinha quando entrar `pism1/literatura` no cronograma.
3. O `CLAUDE.md` do `quarks-aulas` que está no repositório já diz **"Sem Literatura nos slides do IF"** (12/12/2026). A versão antiga, a que falava em "Literatura do IF… ao criar a primeira, acrescente a cor", está desatualizada. O curso `if/literatura` saiu do cronograma.

---

## 1. O padrão medido

### 1.1 Números (todas as partes, por script)
Como contei:
- "Palavras por tela" é o texto visível das telas de conteúdo. Ficam de fora a capa, as questões, as telas de leitura, as notas, a resolução e o SVG; cada fórmula conta 1.
- "Tela de leitura" é a tela com `.texto-base`.
- "Letras do passo" é o texto do `li` de `ol.passos`, sem os comandos do LaTeX. Na Física e na Matemática os passos são quase só fórmula, por isso dão poucas letras. Para comparar com a Literatura, vale a coluna do Português e a da Química.

| | Português IF | Física PISM I | Química PISM I | Matemática PISM I | Literatura PISM I hoje |
|---|---|---|---|---|---|
| Arquivos | 39 partes + 9 blocos, 11 js | 60 + 11, 14 js | 41 + 8, 9 js | 51 + 10, 14 js | **nada** (nem cronograma) |
| Nomes de animação usados nas telas | 49 (9 são cópias do "marca-texto" com prefixos diferentes) | 79 | 60 | 122 | 0 |
| Partes com animação de JS | **39 de 39**; nenhum `@keyframes` nem SMIL | 58 de 60 | 41 de 41 | 51 de 51 | |
| Telas por parte | 12 a 30 (média 19,1; mediana 18) | 12 a 20 (16,1) | 14 a 23 (17,4) | 14 a 23 (18,4) | |
| Palavras por tela de conteúdo | **55** (17 a 155; mediana 53) | 62 | 67 | 44 | |
| Telas de leitura por parte | **0 a 6 (média 2,8)**; 109 nas partes | 0 | 0 | 0 | |
| Palavras por tela de leitura | 26 a 481 (média 181) | | | | |
| Questões por parte | 2 a 3 (3,0) | 2 a 4 (3,0) | 3 a 4 (3,1) | 3 a 4 (3,2) | |
| Passos da resolução | 757; **média 29 letras**, máx. 52; 17 acima de 40 | 1.228 (fórmulas) | 995; média 25, máx. 45 | 1.150 (fórmulas) | |
| `data-nome` com o assunto | 156 de 156 | 218 de 235 | 182 de 182 | 216 de 216 | |
| Código do banco nas notas | 156 de 156 (POR-) | 235 de 235 | 182 de 182 | 216 de 216 | |
| Discursivas (molde ✓ e `ul.itens` a, b, c) | **0** (o IF não tem discursiva; os 10 `ul.itens` são itens I e II de objetiva) | 38 | 48 | 36 | |
| `.larga` / `.compacta` | **155** / 0 | 47 / 19 | 89 / 68 | 25 / 21 | |
| Enunciado abaixo de 22 px | 0 | 26 | 32 (18 a 21 px) | 7 | |
| Versos / estrofes / linhas numeradas (`ln`, `num`) / `.fonte` / `.vocab` | 990 / 213 / 522 / 150 / 30 | 0 | 0 | 8 linhas | |
| Comentário "Fonte" no topo | 993 a 2.140 letras (média 1.385) | 554 | 1.266 | 1.450 | |
| Telas sem `aside.notas` | 0 de 852 | 0 | 0 | 0 | |
| Rótulos | "Questão N · IF Sudeste MG AAAA" (92), "Questão N · Modelo IF" (61) | "Questão N · Modelo PISM" (142), "PISM I AAAA · Questão N" (46), "· Discursiva N" (14) | igual à Física, mais "· discursiva" | igual | |

**Telas de leitura do Português do IF no navegador** (Playwright, último clique de cada tela):
- 157 telas e 159 caixas `.texto-base`;
- **nenhum texto na zona da câmera**: nenhuma caixa começa à esquerda de x = 620 e desce abaixo de y = 720;
- nenhuma caixa passa de y = 1020;
- letra: mínima de 18,5 px, mediana de 25 px;
- caixas com 250 palavras ou mais: 30, com letra mediana de 21 px, e 24 delas em duas colunas;
- caixas com 350 palavras ou mais: 5, todas em duas colunas e com 19 a 21 px;
- 7 caixas ficam abaixo de 20 px: `norma-questoes-if` (19 px), `pontuacao-2` (19), `variacao-linguistica-1` (19,5), `variacao-linguistica-2` (19,5 e 18,5) e `variacao-questoes-if` (19 e 19);
- 2 caixas passam 5 px da borda: o link longo da fonte de Duvivier, em `recursos-questoes-if.html` e `recursos-questoes-if-2.html`, não quebra a linha.

### 1.2 Como é o Português do IF (o molde mais próximo)
- **O molde mora dentro da primeira parte** (`leitura-e-interpretacao-1.html`, bloco `<style>` "Molde do Português (copie este bloco)"). Cada uma das 48 partes copia o mesmo bloco. Ele traz:
  - `.pt-texto`, `.pt-lista` e `.citacao` (borda na cor da disciplina);
  - `.texto-base` (caixa branca em posição absoluta), com `.tt` (título), `.verso`, `.estrofe`, `.fonte`, `.vocab` (glossário) e `.intro`;
  - `.texto-base.duas` (duas colunas);
  - `.conteudo.larga` (o painel da questão começa em x = 900 e a área de resolução fica com 780 px);
  - `.painel-questao .trecho` (os versos-chave repetidos na tela da questão).
- **A tela de leitura vem antes da tela da questão:**
  - `data-nome` "Questão N · texto" e olho "Questão N · Modelo IF · leia o poema";
  - a caixa fica em `left:540px` dentro de `.conteudo`, que é x = 620 na tela, de cima a baixo;
  - a coluna da esquerda (cerca de 460 px, acima de y = 720) leva uma pergunta-guia curta ("Repare no par lá / cá");
  - na questão (`.larga`), o painel repete só o trecho-chave (`.trecho`) e o enunciado.
- **Animações:** em 9 dos 11 arquivos, a principal é o **marca-texto** (`data-marca="1"`, `"2"`…: as palavras do texto acendem em ordem e depois surge a conclusão), copiado com prefixos diferentes (`lt-`, `cs-`, `gn-`, `fg-`, `nm-`, `pc-`, `pw-`, `rg-`, `vl-`). Todas as partes têm também uma figura própria. As que servem à Literatura:
  - `rg-silabas`: escansão; as sílabas se fundem e param na última tônica;
  - `rg-rimas`: as letras do esquema de rimas;
  - `gn-enredo`: a curva do enredo;
  - `pc-foco`: o caminho para classificar o narrador;
  - `fg-tira`: um trecho sai e a frase se fecha;
  - `pw-troca`: a palavra que troca;
  - `cg-linha` e `vl-tempo`: linhas do tempo.

  Todas seguem `window.QuarksAnimacoes[nome] = {inicia, roda, zera}`, conferem `matchMedia("(prefers-reduced-motion…)")` e param no quadro final. As **cores ficam escritas no próprio arquivo**, como `COR = { d: "#E8408A", … }` em rosa do Português: quem copiar tem de trocar.
- **Textos:**
  - domínio público inteiro e com a fonte (a "Canção do exílio" com as 5 estrofes, em duas colunas, a 25 px);
  - oficiais com o texto como a prova trouxe (Brecht, Duvivier);
  - linhas numeradas (`ln`, 522) quando a questão cita "linha N".

### 1.3 O que a Literatura deve copiar
**Do PISM I (Física, Química e Matemática):**
1. Rótulo "Questão N · Modelo PISM". Oficial na parte: "Questão N · PISM I 2024". Nos blocos: "PISM I 2024 · Questão 3" e "PISM I 2024 · Discursiva 1". Questão de outro módulo: "Questão N · Modelo PISM II" (o motivo vai nas notas).
2. Código do banco sempre nas notas: "Modelo PISM I, lote pism1-literatura-versificacao, m002. No banco: código LIT-1039." Para oficial: "Oficial PISM I 2025, dia 2, q01, LIT-0008".
3. `data-nome` com o assunto: "Questão 2 · o decassílabo de Castro Alves".
4. **Molde de discursiva** (`modelos-atomicos-2.html`, Questão 3): `ul.itens` com a), b), uma linha-resposta `<li data-passo="2" data-em="2:certo"><b>✓</b>…` com a resposta resumida, "(Discursiva: sem letra.)" na resposta, `erros` por item e o critério sugerido nas notas. **É indispensável aqui:** 24 das 84 oficiais de Literatura do PISM I são discursivas (29%), com média de 475 palavras.
5. Comentário "Fonte" completo, como na Química e na Matemática: os blocos e exemplos da teoria, cada questão com lote, m00k, código e gabarito, e as animações.
6. 3 questões por parte; frase-armadilha da parte numa caixa "Atenção" ou "Na prova", testada por uma questão.

**Do Português do IF:**
1. O bloco de estilo do molde (texto-base, duas colunas, `.larga`, `.trecho`, `.citacao`, `.vocab`), copiado igual.
2. **Uma tela de leitura antes de cada questão de texto longo**, e o painel da questão só com o trecho-chave.
3. Densidade **completa, mas com telas leves**: cerca de 50 a 60 palavras por tela de conteúdo (o Português ficou em 55). O texto literário fica para as telas de leitura.
4. Passos de resolução no formato de leitura (pista, recurso, efeito), média de 25 a 30 letras e **nenhum acima de 40** (o Português teve 17 acima de 40).
5. Marca-texto nas telas de análise e uma figura própria por parte.

**A melhorar em relação ao Português:**
- letra do texto-base nunca abaixo de 22 px (o Português chegou a 18,5);
- `.fonte` com `overflow-wrap: anywhere` (para o link longo não passar da borda);
- molde guardado num arquivo durável (o "Fonte" do Português aponta para `/tmp/…/por/MOLDE.md`, que já não existe).

---

## 2. Pontos próprios da Literatura

### 2.1 Texto literário na tela 1920x1080, com o canto da câmera livre
Regra do motor: `.conteudo` começa em x = 80 e y = 120. Abaixo de y = 720, só à direita de x = 620. Dentro de `.conteudo`, isso dá `left ≥ 540px` para tudo o que desce abaixo de y = 720. Proposta, a partir do que funcionou no Português do IF:

| Tipo de tela | Como montar | Letra |
|---|---|---|
| **Leitura de poema curto** (até cerca de 20 versos) | `.texto-base` em `left:540px; right:0; top:40px`, uma coluna, estrofes com `.estrofe`. Pergunta-guia à esquerda, acima de y = 720 (largura ≤ 460 px) | 27 a 30 px |
| **Poema longo** (21 a 44 versos) ou **prosa de 180 a 350 palavras** | `.texto-base.duas` no mesmo lugar, `column-rule` lilás, `break-inside: avoid` na estrofe | **22 a 25 px** (mínimo 22) |
| **Texto acima de cerca de 350 palavras** (a média do texto-base das discursivas do PISM I é 445) | **duas telas de leitura** "(1 de 2)" e "(2 de 2)", cortadas em fim de estrofe ou de parágrafo. Nunca abaixo de 22 px | 22 a 25 px |
| **Dois textos** (TEXTO I e TEXTO II; 5 das 84 oficiais) | uma tela por texto, ou `.duas` com o I numa coluna e o II na outra, se couber a 22 px | |
| **Análise de um trecho** (conteúdo) | trecho na caixa da esquerda **só até y = 720** (no máximo 6 a 8 versos a cerca de 34 px, como "O soneto" do Português) e a análise em cartões à direita; ou o trecho à direita (x ≥ 620) de cima a baixo e a análise à esquerda, no alto | 30 a 34 px |
| **Citação curta** | `.citacao` (borda na cor da disciplina), com autor e obra em `.fonte` | 30 a 34 px |
| **Tela da questão** | `.conteudo.larga`: painel de x = 900 a 1840; `.trecho` com 1 a 4 versos; área de resolução de 780 px em L | enunciado ≥ 22 px |

Mais regras:
- Verso é uma linha: `.verso` com `display:block`. Nada de verso partido por falta de largura. Se partir, use duas colunas ou letra menor até 22 px. Se ainda partir, recuo deslocado (`padding-left` com `text-indent` negativo), como nas edições.
- `.fonte` em toda tela de leitura (autor, obra, ano, "ortografia atualizada"). O glossário da prova vai em `.vocab`.
- Linhas numeradas (`ln`) só quando a questão cita "linha N" ou "verso N".
- Modo sala (tecla S) aumenta 4%: deixe 30 px de folga no pé da caixa.
- Confira cada tela de leitura no Playwright, como no script deste estudo: nada na zona da câmera, nada transbordando, letra ≥ 22 px.

### 2.2 Figuras animadas que fazem sentido em Literatura (sem virar enfeite)
**Critério:** a figura se move para mostrar uma **relação do texto** (som, forma, ponto de vista, tempo, quem fala, diálogo entre obras), nunca para ilustrar o assunto. Ficam proibidos:
- pena que escreve, livro que folheia, retrato de autor;
- capa, foto, pintura (o *Abaporu* é descrito), xilogravura de artista e poema concreto reais (a regra da TRILHA diz que eles "não se desenham").

Uma figura de conteúdo por parte, além do marca-texto. Arquivos em `aulas/literatura/pism1/`, com **prefixo `li-`** (o `lt-` já é da Leitura no Português) e cores da Literatura no `COR`.

| Item do Portal | Figura que mostra o conteúdo | Base |
|---|---|---|
| lit01 Gêneros literários | `li-quebra`: a frase "O ônibus atrasou de novo" da notícia se parte em versos e vira poema (o gancho do Portal); `li-interface`: círculos do lírico, do narrativo e do dramático que se cruzam (a canção, a crônica) | nova |
| lit02 Elementos da narrativa | `pc-foco` (o caminho para classificar o narrador); `gn-enredo` (a curva do enredo); `li-olhar`: a mesma briga vista por quem brigou, pela amiga e por quem ouviu falar, e o que cada um vê (focalização) | cópia + nova |
| lit03 Versificação | `rg-silabas` (escansão: "Minha terra tem palmeiras", "Alma minha gentil"); `rg-rimas` (ABAB, ABBA); `li-soneto` (os blocos 4 + 4 + 3 + 3 se empilham e a chave de ouro acende); `li-ritmo` (as tônicas pulsam devagar: 2ª e 5ª em "I-Juca Pirama"); `li-cavalga` (a frase passa por cima do fim do verso: enjambement); `li-cordel` (a sextilha com rima nos versos 2, 4 e 6) | cópia + nova |
| lit04 Linguagem poética | `fg-tira` (o "como" sai: a comparação vira metáfora); `li-parte-todo` (a seta da parte para o todo: metonímia); `li-sentidos` (os sentidos ligados numa sinestesia) | cópia + nova |
| lit05 Intertextualidade | `li-dialogo`: "Meus oito anos" de Casimiro e a paródia de Oswald (domínio público desde 2025) lado a lado; as linhas entre os versos que se correspondem se desenham uma a uma, e o que muda acende | nova |
| lit06 Texto e contexto | `li-linha`: linha do tempo com três marcos distintos (época retratada, escrita e publicação), só com datas da apostila; o marcador anda | base `cg-linha` |
| lit07 Autoria feminina | `li-voz`: o balão de fala passa de "ela, vista por eles" para "a voz dela" (ponto de vista) | nova |
| lit08 Poesia africana | `li-mapa`: os cinco países africanos de língua portuguesa acendem com o ano da independência (datas da apostila) e a palavra-chave do eixo | nova |
| lit09 Negritude | `li-voz` (falar **sobre** × falar **de dentro**: Castro Alves e Luiz Gama ou Cruz e Sousa); `li-linha` com os marcos da apostila | reuso |
| lit10 Castro Alves | `li-tom`: os "dois momentos" de "O navio negreiro" (contemplação, depois o "sonho dantesco") numa linha de tom que muda, com os versos-pista; a tabela das três gerações que desliza | nova |
| lit11 Pobreza na prosa | `li-voz` (de fora: *O cortiço*; de dentro: Carolina), esquemático | reuso |
| lit12 Autores sugeridos | `li-eixos`: os quatro eixos do Módulo I e os autores sugeridos entrando em cada um (o "mapa" do edital; só ligações que o programa ou a teoria afirmam) | nova |
| lit13 Poesia contemporânea | `li-medida`: barras com o tamanho de cada verso (metrificado: iguais; livre: irregular); poema visual **autoral** ("cai" vira "ai", como a Modelo m020) | nova |

**Pedidas no brief:**
- **Linha do tempo das escolas:** só como moldura de contexto (lit06, lit10). As escolas não são conteúdo próprio do PISM I (ver 2.5).
- **Mapa de influências:** só com ligações afirmadas na teoria (Casimiro → Oswald; "Canção do exílio" e as retomadas; Castro Alves → a negritude contemporânea como contraste "sobre / de dentro"). Nada de ligação inventada.
- **Estrutura do soneto e métrica:** `li-soneto`, `rg-silabas` e `rg-rimas`.
- **Cantigas** (paralelismo e refrão: os versos que se repetem com uma palavra trocada acendem em par): só se o dono quiser as escolas da base (decisão 3).

Regras de sempre: só a tela aberta se move; ciclos de 4 a 7 s; o quadro final fica parado; `prefers-reduced-motion` mostra o quadro final; nada abaixo de y = 720 à esquerda de x = 620; vídeo curto no Playwright antes de entregar.

### 2.3 Cor da disciplina
- A gestão já usa **#D62839** (`SL_COR.literatura = ['#D62839', '#FDE7E9', '#B81D2D']`). `motor/aula.css` não tem a cor, e **a verificação falha** sem ela (`scripts/verificar_tudo.py`, regra "cor"). Linha proposta (a `--d-escura` é nova, no mesmo tom do Português `#4A0F2B`):
  ```css
  [data-disc="literatura"] { --d: #D62839; --d-forte: #B81D2D; --d-escura: #4D0F17; --d-clara: #FDE7E9; }
  ```
- Contraste (WCAG):

  | Combinação | Contraste |
  |---|---|
  | Branco sobre `--d` (selo da capa, pílula de resposta) | 4,97 (o Português tem 3,80) |
  | `--d-forte` sobre `--d-clara` (selo) | 5,47 |
  | `--d-forte` sobre o lilás do fundo (olho) | 5,98 |
  | `--d` sobre o lilás | 4,61 |

  Tudo passa em texto grande.
- **Atenção:** o vermelho da Literatura é quase igual ao `--erro` do motor (#C2384F), contraste de **1,06** entre os dois. O motor usa `--erro` no "por que está errada" das alternativas e no `.riscado`. Com o acento vermelho:
  - a `.pilula-resposta` (fundo `--d`) do exemplo resolvido pode parecer "errado";
  - o marca-texto em vermelho-claro parece correção.

  Proposta: na Literatura, a `.pilula-resposta` usa `--d-escura` (ou o verde `--certo`); o marca-texto usa o creme `#FFF4C2` (já está no `COR` do Português), não o vermelho; o vermelho fica para o selo, o olho e os detalhes. Decisão do dono (4).

### 2.4 Direitos autorais (o que cabe citar)
Não é parecer jurídico: é a regra que o cérebro já usa, aplicada aos slides.
- Pela Lei 9.610/1998, a obra cai em domínio público 70 anos depois de 1º de janeiro do ano seguinte à morte do autor (art. 41).
- O art. 46, III permite citar "passagens" para estudo, crítica ou polêmica, na medida justificada, com o autor e a origem.
- Os slides viram **vídeo gravado** para os alunos. Isso pesa mais do que um uso só em sala.

**O peso no PISM I é grande:**
- dos 10 autores sugeridos no Módulo I, **só Castro Alves** é domínio público;
- Carolina Maria de Jesus (m. 1977) fica livre em 2048; Noémia de Sousa (m. 2002) em 2073; José Craveirinha (m. 2003) em 2074;
- Conceição Evaristo, Paulina Chiziane, Ana Paula Tavares, Conceição Lima, Jarid Arraes e Geovani Martins estão vivos;
- nas 84 oficiais, as fontes são quase todas de autores protegidos (Gullar 4, Evaristo 3, Craveirinha 3, Chico Buarque, Chiziane, Racionais MC's, Leminski…);
- Literaturas africanas (15) e Poesia contemporânea (15) são os subcapítulos que mais caem.

**Regra proposta, igual à da apostila (`plano.md`), à da TRILHA e à dos lotes Modelo:**
1. **Domínio público:** texto inteiro na tela de leitura, com a redação conferida (wikisource ou o texto do banco), grafia atualizada e `.fonte`. Exemplos: Castro Alves, Gonçalves Dias, Casimiro, Álvares de Azevedo, Luiz Gama, Maria Firmina, Cruz e Sousa, Bilac, Augusto dos Anjos, Machado, Lima Barreto, Camões, Gonzaga, Cláudio, Mário de Andrade, Oswald (desde 2025), Graciliano (desde 2024).
2. **Autor protegido, em tela de conteúdo:** a obra é descrita e comentada com palavras do Quarks. No máximo uma citação curta (até 5 versos ou 2 frases, o limite dos lotes Modelo), para análise, com autor e obra, **copiada do texto já transcrito no banco**. Nada de letra de canção, rap ou slam além disso. Exemplo de estilo: texto autoral com "(Texto elaborado pelo Quarks, no estilo de …)".
3. **Questão oficial:** o texto-base **como a prova trouxe** (é o recorte da banca), com a linha de fonte da prova, só na tela de leitura daquela questão. Ele é **copiado por script** do arquivo do banco, nunca redigitado: o registro de decisões, na linha 1333 de `decisoes/registro.md`, conta que a digitação de crônicas foi bloqueada pelo filtro de direitos do modelo. O Português do IF já faz assim (Brecht, Duvivier). **Precisa do "sim" do dono** (decisão 2): sem isso, os blocos "Questões do PISM" ficam quase vazios.
4. **Questão Modelo:** só as do banco, que já seguem a regra (domínio público, autoral ou citação curta).
5. **Imagem:** nenhuma imagem real (capa, foto, pintura, poema visual de autor). Desenho só esquemático ou autoral.

### 2.5 De onde sai o conteúdo e em que ordem
- Não há apostila do acompanhamento (AE) de Literatura do PISM I. A **teoria do Portal** (lit01 a lit13) segue o programa (descritores comuns e os 4 eixos do Módulo I). Ela é a mais nova e foi revisada pelo dono em 13/11/2026: proponho que ela dê **a ordem e a divisão**, como o AE faz nas outras disciplinas. Os blocos da apostila (cap01, cap06, cap11) são a mesma teoria, já incluídos no Portal ("AMPLIA").
- **Escolas da "base"** (Trovadorismo e Humanismo, Classicismo, Arcadismo, as duas primeiras gerações românticas):
  - estão na apostila do PISM I por pedido do dono (12/10/2026, "todo o conteúdo");
  - o Portal as põe fora do PISM I;
  - **nenhuma das 84 oficiais do PISM I** cobrou essas escolas (raio-x);
  - o Barroco e o Quinhentismo já saíram em 24/11/2026 por estarem fora do programa.

  Recomendo **não fazer partes próprias** (só o contexto, numa frase, onde servir, como o Romantismo em lit10). Decisão do dono (3).
- **Sobreposição com o Português do PISM I**: no cronograma, "Figuras de linguagem" (1.5) e "Crônica, conto e poema" (1.1). A Literatura cita "**Figuras de linguagem**, no Português" e aplica ao poema, sem repetir a definição (é a regra do `plano.md`).
- **Obras indicadas (PISM):** a lista do edital ainda não veio (pendência do dono). O lit12 trata os autores sugeridos; a parte dele fica por último.

---

## 3. Cronograma proposto (a régua deste estudo)

Os nomes de capítulo e subcapítulo são os do banco e do Portal. O `t` do subcapítulo é único em todo o curso, como o `lugar_no_plano` exige. "Partes" é estimativa: cerca de 1.700 a 2.000 palavras de Portal por parte, com os exemplos virando questões.

| Ordem | Capítulo | Subcapítulo (`t`) | Portal (palavras, exemplos) | Partes | Oficiais (disc.) | Modelo (disc.) |
|---|---|---|---|---|---|---|
| 1 | Teoria literária | Gêneros literários | lit01 (3.752, 6) | 2 | 2 (1) | 10 (3) |
| 2 | Teoria literária | Elementos da narrativa | lit02 (4.079, 8) | 2 | 8 (1) | 10 (3) |
| 3 | Teoria literária | Versificação | lit03 (4.519, 8) | 3 | 0 | 20 (5) |
| 4 | Teoria literária | Figuras de linguagem | lit04 (4.472, 7) | 2 | 10 (3) | 15 (4) |
| 5 | Teoria literária | Literatura e outras artes | lit05 (4.218, 6) | 2 | 12 (3) | 10 (3) |
| 6 | Teoria literária | Literatura e sociedade | lit06 (3.593, 5) | 2 | 0 | 20 (5) |
| 7 | Literatura contemporânea | Autoria feminina e diversidade | lit07 (3.482, 6) | 2 | 9 (6) | 30 (9) |
| 8 | Literatura contemporânea | Literaturas africanas e afro-brasileira | lit08 (2.849, 4) e lit09 (3.437, 5) | 3 a 4 | 15 (3) | 50 (15) |
| 9 | Romantismo | Poesia romântica | lit10 (3.288, 6) | 2 | 1 (0) | 10 (3) |
| 10 | Literatura contemporânea | Prosa contemporânea | lit11 (3.242, 4) | 2 | 8 (1) | 10 (3) |
| 11 | Literatura contemporânea | Poesia contemporânea | lit13 (3.716, 7) | 2 | 15 (2) | 30 (9) |
| 12 | Obras indicadas (PISM) | Obras indicadas (PISM) | lit12 (4.114, 6) | 2 | 0 | 20 (5) |

- **Total:** cerca de **26 a 27 partes**.
- **Oficiais:** 80 do Módulo I, mais 4 de outro módulo (Terceira fase 3 e Realismo 1, PISM II e III), que ficam de fora ou entram com o rótulo do módulo, dito nas notas.
- **Blocos "Questões do PISM":** com 5 questões por bloco, como no Português do IF (lá, cada questão longa ocupa duas telas), dá cerca de **12 a 14 blocos**. Ficam de fora as sobras para as partes: o Modelo dá conta, com 255 questões e 73 discursivas (235 e 67 sem Realismo e Terceira fase, que são de outros módulos).
- **Ordem:** a do Portal (cap. 1 inteiro, depois Literatura contemporânea, com Romantismo no lugar do lit10). Como "Literatura contemporânea" aparece em dois trechos (lit07 a lit09 e lit11 a lit13), o cronograma pode ter o capítulo **uma vez só**, na ordem lit07, lit08, lit09, lit11, lit13, com Romantismo (lit10) antes dele. Fica mais limpo para os blocos.
- O detalhe dos blocos e das sobras é para o `estudo-questoes.md`.

---

## 4. Build e verificação (o que vai falhar e o que preparar)
O `verificar_tudo.py` (linhas 85 a 140) e o `build.py` (`lugar_no_plano`, linha 253) pedem, para a primeira parte de Literatura:
1. **Cor** em `motor/aula.css` (`[data-disc="literatura"]`). Sem ela: erro "cor".
2. **Pasta** `aulas/literatura/pism1/`. A disciplina do cabeçalho tem de ser a da pasta, e o curso também.
3. **`planejamento/cronograma.json`** com a chave `pism1/literatura`. Sem ela, a parte "não foi achada", e o `--sistema` a manda para "Outros". Junto, o `planejamento/cronograma.html`.
4. Cabeçalho `{"disciplina":"literatura","curso":"PISM I","assunto":"<t do subcapítulo>","parte":"Parte k de N","titulo":"…","scripts":["animacoes-li-….js"]}`. Na "Parte única", o `assunto` é o capítulo e o `titulo` é o subcapítulo.
5. **Palavra "aula":** a verificação só perdoa a palavra no enunciado de uma questão oficial. A **tela de leitura não é questão**: se um texto oficial tiver "aula" (por exemplo, numa crônica ou num diário), a verificação falha. Saídas, a combinar: trocar a regra para ignorar o `.texto-base` com `.fonte` de prova, ou pôr o texto na própria tela da questão.
6. Depois de cada lote: `python3 build.py`, `python3 build.py --sistema ../quarks-gestao/slides` e `python3 scripts/verificar_tudo.py`, com commit nos dois repositórios. A Literatura aparece na aba Slides quando a gestão for publicada (sobe o `APP_VERSAO`).
7. **A verificação não confere** nada disto, que fica para a conferência à mão e com o Playwright:
   - código LIT- nas notas;
   - rótulo;
   - tamanho dos passos;
   - letra mínima;
   - zona da câmera;
   - transbordo da tela de leitura;
   - SMIL;
   - texto de autor protegido fora da tela de questão oficial.
8. **`CLAUDE.md` das aulas:** acrescentar a Literatura na lista de disciplinas e a densidade ("completa, como o Português, com o texto literário nas telas de leitura") e apontar para o molde.

---

## 5. Checklist da primeira parte (molde) e ordem de criação

### Checklist (Literatura do PISM I)
**Antes**
- [ ] Ler o item do Portal (`portal/litNN/portal.md` e `mapa.md`) e os blocos da apostila que ele amplia. Anotar os exemplos (nome e texto), as atenções e o "O essencial".
- [ ] Separar 3 questões: Modelo PISM I do lote do subcapítulo, ou oficial que sobrou dos blocos, com o código LIT-. **Uma discursiva por parte** (29% da prova) e uma questão que teste a frase-armadilha. Nunca gêmea, nunca `questoes-ae-*`, nunca uma questão repetida.
- [ ] Para cada texto: domínio público, protegido ou oficial? Aplicar a regra de 2.4. **Copiar o texto do arquivo do banco por script**, nunca redigitar.

**Arquivo**
- [ ] `aulas/literatura/pism1/<subcapitulo>-<k>.html`, com o bloco do molde no `<style>` (texto-base, duas colunas, larga, trecho, citação, vocab), mais `.fonte { overflow-wrap: anywhere }` e os ajustes de cor de 2.3.
- [ ] Comentário "Fonte" completo: item do Portal, blocos, exemplos, cada questão com lote, m00k, LIT- e gabarito, o status de direitos de cada texto e as animações.

**Telas (16 a 22)**
- [ ] Capa: "Literatura · PISM I", "Assunto · Parte k de N", `h1`, `sub` e um emblema que signifique algo (por exemplo, as sílabas de um verso com a última tônica acesa).
- [ ] "Para começar" com o gancho do Portal.
- [ ] Conteúdo com 50 a 60 palavras por tela, definição em `caixa-fundamental`, revelação por `data-passo` e a análise com marca-texto em creme.
- [ ] Uma figura de conteúdo em JS (prefixo `li-`, cores da Literatura, `prefers-reduced-motion`, quadro final parado, nada na zona da câmera). Nada de SMIL.
- [ ] Telas de leitura: x ≥ 620 abaixo de y = 720, letra ≥ 22 px, `.fonte` em todas e divisão em duas telas acima de cerca de 350 palavras.
- [ ] Questões:
  - `.larga` com `.trecho` e `data-nome` "Questão N · assunto";
  - rótulo do item 1.3, sem `p.fonte` na Modelo;
  - um único `2:certo`;
  - discursiva no molde ✓, com `ul.itens`;
  - resolução com `dados`, passos de no máximo 40 letras (pista, recurso, efeito), `resposta` com gabarito ou "(Discursiva: sem letra.)", "Destaque no quadro" e `erros` (com o nome do erro de leitura: extrapolação, redução, contradição, troca de foco, época errada, leitura ao pé da letra).
- [ ] `aside.notas` em todas as telas. Na questão: os cliques, o gabarito, o critério (se for discursiva) e o código.
- [ ] "O essencial" do Portal e "A seguir" com a próxima parte.

**Conferência**
- [ ] `build.py`, `--sistema` e `verificar_tudo.py`.
- [ ] Playwright: câmera, transbordo e letra de cada tela de leitura; vídeo curto de cada animação; modo sala (S).

### Ordem de criação proposta
0. **Preparação, num commit só**, depois das decisões do dono:
   - cor no `motor/aula.css`;
   - `pism1/literatura` no `cronograma.json` e no `cronograma.html`;
   - `planejamento/estudo-pism1-literatura/` com este estudo, o `MOLDE.md` durável e a seção "Literatura" em `questoes-pism1.md`;
   - `CLAUDE.md` das aulas (Literatura e densidade).
1. **Molde: Versificação, Parte 1** ("Métrica e escansão"). Estreia a tela de leitura, o `rg-silabas` e o `rg-rimas` em vermelho, a discursiva (m004, Bilac: 13 sílabas gramaticais × 10 poéticas) e as Modelo LIT-10xx. Todos os textos são de domínio público ou autorais. Conferir com o dono antes de seguir.
2. **Molde de autor protegido: Literaturas africanas, Parte 1** (lit08). Põe à prova a regra de 2.4 (obra descrita, citação curta, oficial como a prova trouxe). Conferir com o dono.
3. Lote Teoria literária: Gêneros (2), Elementos da narrativa (2), Versificação 2 e 3, Figuras de linguagem (2), Literatura e outras artes (2), Literatura e sociedade (2); depois os blocos do capítulo.
4. Lote Romantismo: Poesia romântica (2), com Castro Alves e as oficiais de "O navio negreiro".
5. Lote Literatura contemporânea: Autoria feminina (2), Literaturas africanas 2 a 4, Prosa contemporânea (2), Poesia contemporânea (2); depois os blocos.
6. Obras indicadas (2), quando o dono mandar a lista do edital. No fim: cronograma "pronto", registro no cérebro e publicação da gestão quando o dono autorizar.

---

## 6. Falhas encontradas no caminho (não corrigidas: este trabalho é só leitura)
1. **"Fonte" apontando para arquivo temporário que já não existe:** 150 partes citam `/tmp/claude-0/s/…/scratchpad/…` (por exemplo, o "Molde do Português" em `/tmp/claude-0/s/833791140277/scratchpad/por/MOLDE.md`):
   - Português IF: 38;
   - Química PISM III: 68;
   - Matemática PISM III: 32;
   - Física PISM III: 6;
   - Química PISM II: 4;
   - Química IF: 2.

   Os estudos em `planejamento/` também citam. É comentário (não aparece na tela), mas a referência está quebrada. O molde do Português só existe dentro de `leitura-e-interpretacao-1.html`.
2. **Português do IF:**
   - 7 caixas de texto-base abaixo de 20 px (18,5 a 19,5 px; arquivos no item 1.1);
   - o link da fonte de Duvivier passa 5 px da borda em `recursos-questoes-if.html` e `recursos-questoes-if-2.html` (falta `overflow-wrap` em `.fonte`);
   - o nome do autor aparece de dois jeitos nas mesmas telas: "Gregorio" no título e "Gregório" na fonte.
3. **Química do PISM I:** 32 enunciados abaixo de 22 px (18 a 21 px, em 15 partes), contra a recomendação do próprio estudo da Química (letra de pelo menos 22 px).
4. **`apostilas/pism1/literatura/plano.md`:**
   - ainda diz "Plano não aprovado pelo dono" e "Atualizado em 12/10/2026", mas o pendências registra a teoria do Portal e a apostila "revisadas" em 13/11/2026;
   - a tabela de status mostra Barroco e Quinhentismo como "retirado", mas a seção "Sequência e exemplos" ainda descreve os dois como se estivessem na apostila.

   Inconsistência só de texto, no cérebro.

---

## 7. Decisões do dono
- ❌ **Ordem e divisão da Literatura do PISM I pela trilha do Portal** (lit01 a lit13, cerca de 26 a 27 partes e 12 a 14 blocos "Questões do PISM")? Recomendo **sim**.
- ❌ **Textos de autores protegidos:** nas questões oficiais, o texto como a prova trouxe, só na tela daquela questão e com a fonte; no resto, obra descrita e citação curta (até 5 versos)? Recomendo **sim**. Sem isso, quase todos os blocos ficam sem questão, porque 9 dos 10 autores sugeridos são protegidos.
- ❌ **Escolas da "base"** (Trovadorismo, Humanismo, Classicismo, Arcadismo) **sem partes próprias** nos slides do PISM I (nenhuma das 84 oficiais cobrou)? Recomendo **sim**.
- ❌ **Cor:** manter o vermelho #D62839 da gestão, com a pílula de resposta escura e o marca-texto creme, para não confundir com o vermelho de "errado"? Recomendo **sim**.
- ❌ **Primeira parte (molde): Versificação, Parte 1**, e depois Literaturas africanas, Parte 1, como teste da regra de direitos? Recomendo **sim**.
- ❌ Diga **"pode corrigir"** para eu consertar numa branch as falhas da seção 6 (fontes temporárias, letra pequena no Português do IF e na Química do PISM I, link da fonte e `plano.md`).
- ❌ Falta a **lista de obras indicadas do edital do PISM I** para fazer a parte "Obras indicadas (PISM)".

---

## Resumo (10 linhas)
1. Não existe nenhuma parte de Literatura, nem `pism1/literatura` no cronograma. O `build.py` já aceita a disciplina (commitado); falta a cor em `motor/aula.css`, e a verificação falha sem ela.
2. O padrão mais próximo é o Português do IF: tela de leitura antes de cada questão, `.texto-base` em x ≥ 620, duas colunas, `.larga` com `.trecho`, marca-texto e uma figura por parte.
3. Medidas do Português do IF: 19 telas por parte, 55 palavras por tela, 2,8 telas de leitura por parte (181 palavras), passos de 29 letras e 100% dos códigos nas notas. No Playwright, nada na câmera, mas houve letra de até 18,5 px.
4. Do PISM I vêm os rótulos "Modelo PISM" e "PISM I AAAA", o código LIT- nas notas, o `data-nome` com o assunto e o molde de discursiva: 29% das oficiais de Literatura são discursivas.
5. Texto na tela: até cerca de 20 versos, uma coluna a 27–30 px; até cerca de 350 palavras, duas colunas a 22–25 px; acima disso, duas telas. Nunca abaixo de 22 px.
6. Figuras com sentido: escansão, esquema de rimas, soneto, ritmo, enjambement, foco narrativo, curva do enredo, diálogo entre textos, linha do tempo de contexto, mapa dos países africanos e "quem fala". Nada de retrato, capa ou pintura.
7. Cor #D62839 (a gestão já usa), proposta com `--d-forte` #B81D2D, `--d-clara` #FDE7E9 e `--d-escura` #4D0F17. Ela é quase igual ao `--erro` (1,06): pílula de resposta escura e marca-texto creme.
8. Direitos: 9 dos 10 autores sugeridos do Módulo I são protegidos. Proposta: domínio público inteiro; protegido só descrito ou em citação curta; oficial como a prova trouxe, copiada do banco.
9. Plano: trilha do Portal, cerca de 26 a 27 partes e 12 a 14 blocos, com 80 oficiais e 255 Modelo; as escolas da base sem partes próprias.
10. Molde: Versificação, Parte 1, depois Literaturas africanas, Parte 1, como teste de direitos. Há seis decisões do dono e uma lista do edital pendentes.
