# Estudo: slides de Física do PISM II (padrão atual, reaproveitamento e animações)

Data: 06/12/2026. É só estudo: nenhum arquivo dos repositórios foi editado, nenhuma parte foi criada e nenhum commit foi feito (a única escrita é este relatório). O `git status` do `quarks-aulas` continuou limpo depois da verificação.

**Fontes usadas**
- `quarks-aulas`, branch `claude/nifty-hawking-xye2xh`, igual ao `origin/main` (3b95492, 05/12/2026, "Química do PISM I: 41 partes e 8 blocos"). A **Física do PISM I está completa desde 05/12/2026** (60 partes + 11 blocos) e é o padrão de referência da Física; a Química do PISM I é a mais recente e entra na comparação.
- `quarks-cerebro` e `quarks-gestao` locais iguais ao `origin/main` (cbf90d989 e 6e095c32, 05/12/2026). Desta vez os clones **não** estão velhos.
- Abertos e lidos de verdade: `aulas/fisica/pism1/energia-3.html` (parte com discursiva, 15 telas), `energia-pism-4.html` (bloco com 3 discursivas), o "A seguir" de `corpo-extenso-4.html`, `estatica-pism.html` e `energia-pism-4.html`, os cabeçalhos e a fábrica de animação de todos os `animacoes-*.js` da Física (PISM I e IF), `motor/aula.js` (ciclo das animações), `motor/aula.css`, `build.py` (`lugar_no_plano`, `info_slides`), `scripts/verificar_tudo.py` e o `CLAUDE.md`.
- Medidas por script (pasta `/tmp/claude-0/s/833791140277/scratchpad/fis2/`): `medir.py` (números agregados), `porarq.py` (um arquivo por linha), `zona.py` (zona da câmera no navegador, Playwright com `/usr/bin/google-chrome`, último clique de cada tela) e `apost.py` (palavras, blocos, exemplos e figuras da apostila por subcapítulo).
- Apostila: `apostilas/pism2/fisica/cap06-termologia.md`, `cap07-optica.md`, `cap08-ondulatoria.md`, `plano.md`, `CORRECOES-APOSTILA-PORTAL.md` (já aplicadas e regravadas em 16/11) e a Hidrostática do PISM I (abaixo).

**Correção do brief:** a teoria de Fluidos **não** está em `apostilas/pism1/fisica/cap05-estatica-e-hidrostatica.md` (5.3 a 5.7). Esse arquivo saiu em 08/11/2026. Ela está em **`apostilas/pism1/fisica/cap06-hidrostatica-e-hidrodinamica.md`**, capítulo 6 "Hidrostática e Hidrodinâmica" do PISM I: 6.1 Densidade e pressão, 6.2 Teorema de Stevin, 6.3 Princípio de Pascal, 6.4 Empuxo e 6.5 Hidrodinâmica. São 14 blocos, 7,6 mil palavras, 19 exemplos e 12 figuras, com um bloco "**Efeito Bernoulli**" que o cronograma não tem.

---

## 1. O padrão atual (Física do PISM I, 05/12/2026)

### 1.1 Números (todas as partes, por script)
"Palavras por tela" = texto visível das telas de conteúdo (sem capa, questões, notas, resolução e SVG; cada fórmula conta 1). "Letras do passo" = texto de cada `li` de `ol.passos`, com a fórmula sem os comandos do LaTeX; entre parênteses, contando o código LaTeX.

| | Física PISM I (`aulas/fisica/pism1`) | Física IF (`aulas/fisica/if`) | Química PISM I (a mais recente) | Matemática PISM I |
|---|---|---|---|---|
| Arquivos | 60 partes + 11 blocos, 14 js, 79 nomes de animação | 30 partes + 6 blocos, 6 js, 25 nomes | 41 + 8, 9 js, 60 nomes | 51 + 10, 14 js, 122 nomes |
| Telas por parte | **12 a 20 (média 16,1)** | 9 a 23 (15,4) | 14 a 23 (17,4) | 14 a 23 (18,4) |
| Palavras por tela | **65** (13 a 124; mediana 64) | 62 (23 a 115) | 71 (21 a 138) | 47 (9 a 99) |
| Questões por parte | 2 a 4 (3,0) | 2 a 4 (3,0) | 3 a 4 (3,1) | 3 a 4 (3,2) |
| Passos da resolução | 1.231, média **22** (31), máx. 60; 183 com `<b>` (quase todos o "A)" da discursiva) | 424, média 35 (38), máx. 69; 134 com título em negrito | 993, média 25, máx. 44 | 1.144, média 21, máx. 49 |
| Rótulo da questão | "Questão N · Modelo PISM" (147); bloco "PISM I AAAA · Questão N" (46) e "· Discursiva N" (14); "Questão N · PISM I AAAA" (6); "· Modelo Livros · discursiva" (6); "Modelo IF" (2) | "Questão N · Modelo IF" (78), "Questão N · IF Sudeste MG AAAA" (11); bloco "IF Sudeste MG AAAA · Questão N" | "Questão N · Modelo PISM" (91) e "· discursiva" (14) | "Questão N · Modelo PISM" (117) |
| `data-nome` com o assunto ("Questão 2 · montanha-russa") | 213 de 235 | **28 de 117** | 182 de 182 | 216 de 216 |
| Código do banco nas notas | 235 de 235 | 117 de 117 | 182 de 182 | 216 de 216 |
| Discursivas | 32 (em 18 das 60 partes) | **0** | 36 | 29 |
| `.compacta` / `conteudo larga` | 18 / 3 | 1 / 0 | 67 / 0 | 21 / 0 |
| Partes com animação de JS | 58 de 60 (`energia-1` e `trabalho-2` só com CSS) | 22 de 30 | 41 de 41 | 51 de 51 |
| Comentário "Fonte" | 155 a 1.112 letras (média 518) | 242 a 757 (428) | 404 a 2.120 (1.155) | 469 a 1.956 (1.304) |
| Telas sem `aside.notas` | 0 de 1.043 | 0 de 501 | 0 de 783 | 0 de 1.011 |
| SMIL (`<animate…>`) | 0 | 0 | 0 | 0 |

### 1.2 Anatomia de uma parte (modelo: `energia-3.html`, "Conservação na prática", 15 telas)

**Cabeçalho** (JSON válido; pode ocupar várias linhas):
```
<!--aula
{"disciplina": "fisica", "curso": "PISM II", "assunto": "<t do subcapítulo no cronograma>", "parte": "Parte k de N", "titulo": "<título da parte>", "scripts": ["animacoes-<grupo>.js"]}
-->
```
- **Comentário "Fonte"** logo abaixo, no padrão da `energia-3`: seção da apostila e cada bloco "Teoria:", o nome e os números de cada exemplo, o que foi para outra parte, cada questão com lote, m00k, código FIS- e "sobra de …", e a lista das animações. A Química e a Matemática fazem isso mais completo (1.100 a 1.300 letras): copie esse nível.
- **`<style>` da parte:** a Física do PISM I repete em cada parte o CSS da tela de questão que não está no motor: `.painel-questao .figura`, `.painel-questao .itens` (itens da discursiva), `.itens .fora` (item de outro assunto, apagado), `.questao .conteudo.larga …` (coluna do enunciado mais larga), `.conteudo.compacta …`, `.alternativas.graficos` e o `.resumo.compacto`. Copie o bloco de uma parte recente (`energia-3.html` ou `energia-pism-4.html`). O CSS das animações de CSS também fica aqui (`@keyframes`, sempre com `.slide.ativo .mostra .x { animation: … }`).

**Sequência de telas**
1. **Capa** (`section.slide.capa`, `data-nome="Capa"`):
   - `div.estrelas`;
   - `.texto-capa` com `span.selo` "Física · PISM II", `p.aula` "Assunto · Parte k de N", `h1` com o título da parte e `p.sub` (frase curta do conteúdo);
   - `svg.emblema` **desenhado com significado** (na `energia-3`, um pêndulo com a trajetória tracejada);
   - `img.logo-capa` com `{{LOGO_BRANCO}}`;
   - notas com o roteiro da parte.
2. **Abertura**: "Para começar" com o gancho da apostila, ou "Método" (a `energia-3` abre com o método "Resolvendo pela energia", um passo por clique, e a dica "Como o PISM cobra").
3. **Conteúdo**:
   - `div.conteudo` com `p.olho`, `h2.titulo`, `p.texto`, caixas (`caixa caixa-fundamental`, `caixa-atencao`, `span.rotulo`) e `.resumo`;
   - posição absoluta: figura à esquerda (x de 0 a 820) e contas à direita (x de 940 a 1760);
   - revelação por `data-passo`.
4. **Exemplos**:
   - `p.olho` "Exemplo" (ou "Exemplo · duas etapas") e o enunciado com os números da apostila em `<b>`;
   - **um clique por linha**: `.contas` com `.eq[data-passo]` em três `span` (lado, "=", lado), a última com `.eq.final`;
   - fecho em `p.texto` ou `span.pilula.pilula-resposta`;
   - o nome do exemplo da apostila vai nas notas.
5. **Frase-armadilha** numa `caixa-atencao` ("Reta ou parábola? Olhe o eixo"), testada por uma das questões.
6. **Animação de conteúdo**: um `div[data-anima][data-anima-passo]` com uma frase de leitura ao lado (tela 8 da `energia-3`, `en-oscilador`).
7. **Questões** (3 por parte), no molde da seção 1.4.
8. **Resumo**: `data-nome="Resumo"`, "O essencial", `.resumo.compacto` com 6 cartões `<b>Rótulo:</b> …`. O último cartão é a "Armadilha". Nota: "Peça para tirarem um print desta tela".
9. **"A seguir"**: `section.slide.capa[data-nome="A seguir"]`, `.texto-capa style="top:250px"`, `p.aula` "A seguir · Assunto · Parte k de N", `h1` igual ao `titulo` da próxima parte, `p.sub` e emblema da próxima. A última parte do capítulo anuncia "Questões do PISM" (`p.aula` "A seguir · Capítulo"). O último bloco anuncia a 1ª parte do capítulo seguinte ("A seguir · Capítulo · Subcapítulo · Parte 1 de N"). O fim do curso fecha com "A seguir · Revisão e simulados" (como `estatica-pism.html`).

### 1.3 Densidade e tamanho: a régua da Física
- **Densidade média** (regra do `CLAUDE.md` para Física): **cerca de 65 palavras por tela**, com frase curta, palavra-chave em `<b>`, e conta e figura no lugar de parágrafo. O IF está em 62. A Química do PISM I (71) ficou acima.
- **Uma parte de cerca de 20 minutos tem de 12 a 20 telas** (média 16) e 3 questões.
- **Régua medida na Física do PISM I:** a apostila (caps. 1 a 5, 62,4 mil palavras e 114 exemplos) virou 60 partes. Dá **cerca de 1.040 palavras e 1,9 exemplo por parte** (de 740 em MU a 1.340 em Trabalho e potência).
- **Aplicada à Física do PISM II** (79,5 mil palavras e 146 exemplos, com a Hidrostática do PISM I), a régua dá **cerca de 76 a 77 partes**. O cronograma atual tem **40**. A quantidade e a lista final são do `estudo-edital.md`; do ponto de vista dos slides, 40 partes obrigariam a pôr cerca de 2.000 palavras em cada parte, ou seja, mais de 30 telas.

| Capítulo (cronograma) | Apostila (palavras · exemplos) | Partes pela régua | Partes no cronograma |
|---|---|---|---|
| 1 Fluidos | 7.566 · 19 | 7 a 9 | 8 |
| 2 Temperatura e calor (6.1 a 6.5) | 18.709 · 27 | 16 a 18 | 10 |
| 3 Gases e termodinâmica (6.6 e 6.7) | 9.563 · 20 | 9 a 10 | **3** |
| 4 Óptica (7.1 a 7.8) | 27.576 · 44 | 23 a 26 | 13 |
| 5 Oscilações e ondas (8.1 a 8.3) | 17.712 · 36 | 17 a 19 | **6** |

### 1.4 Questões e resolução do professor
**Molde da questão objetiva** (é o que a verificação e o `build.py` leem):
```
<section class="slide questao" data-nome="Questão 2 · montanha-russa">
  <div class="conteudo">                       <!-- ou "conteudo larga" / "conteudo compacta" -->
    <div class="area-resolucao"></div>
    <span class="pilula pilula-pausa" data-em="1:some">Pause o vídeo e tente</span>
    <div class="painel-questao">
      <p class="olho">Questão 2 · Modelo PISM</p>
      <p class="enunciado">…</p>               <!-- svg.figura, se houver -->
      <ol class="alternativas">                <!-- "alternativas curtas" para respostas curtas -->
        <li data-em="2:apaga"><b>A</b><span>…</span></li>   <!-- exatamente UM data-em="2:certo" -->
      </ol>
    </div>
  </div>
  <aside class="resolucao">
    <p class="dados"><b>Dados:</b> …</p>
    <ol class="passos"><li>…</li></ol>        <!-- uma linha curta de quadro por passo -->
    <p class="resposta"><b>Resposta:</b> … <b>Gabarito D.</b></p>
    <p class="atencao"><b>Destaque no quadro:</b> …</p>
    <ul class="erros"><li><b>A</b> por que está errada</li> …</ul>
  </aside>
  <aside class="notas"><p>Clique 1 tira o aviso de pausa; clique 2: gabarito D. …</p>
    <p>Questão Modelo PISM II: lote pism2-fisica-<sub>, m0kk, FIS-nnnn.</p></aside>
</section>
```
- **Rótulo (`p.olho`) no PISM II:**
  - "Questão N · Modelo PISM";
  - oficial dentro da parte: "Questão N · PISM II 2024";
  - oficial do Módulo II na prova do PISM III: "Questão N · PISM III 2020", dito nas notas;
  - exercício do livro de base (lotes `pism2-fisica-sala-cNN`): "Questão N · Modelo Livros" ou "Questão N · Exercício em sala";
  - lote de outro curso: "Questão N · Modelo IF", com o motivo nas notas;
  - discursiva: acrescente "· discursiva" (em minúscula, como a Química; a Física do PISM I mistura "· discursiva", "· Discursiva" e "· Discursiva N").
- **`data-nome`** "Questão N · assunto curto"; no bloco, "PISM II 2024 · Questão 12" ou "PISM II 2024 · Discursiva 1".
- **Letra do enunciado de pelo menos 22 px.** Para enunciado longo, use primeiro `conteudo larga` (coluna a partir de x = 900) e depois `.compacta`. A Física do PISM I tem 26 enunciados abaixo de 22 px, quase todos a linha em itálico "Nas questões discursivas…" (20 px).
- **Notas:** "Clique 1 tira o aviso de pausa; clique 2: gabarito X.", os erros comuns e a linha do código, por exemplo:
  - "Questão Modelo PISM I: lote pism1-fisica-energia-mecanica-e-conservacao, m018, FIS-0744.";
  - "Questão oficial do PISM I 2020, discursiva 2, FIS-0294. Sobra de Energia mecânica e conservação.".
  - A figura refeita em SVG também é dita nas notas.
- **Passos:** um por linha de quadro, porque o ✍ Resolução do sistema mostra um por clique e o `build.py` conta as linhas em `r` (dados + passos + resposta).
  - Medida: **cerca de 22 letras** visíveis em média (até 35), **nenhum acima de 60**, sem título em negrito.
  - Conversão de unidade e troca de fórmula vão em linha própria.
  - Na discursiva, o primeiro passo de cada item começa com `<b>A)</b>`.
- **Contas conferidas uma a uma**, de preferência em Python, como fizeram os estudos anteriores.

### 1.5 Molde de discursiva (indispensável: 2 discursivas por ano na prova do PISM II, sempre com itens A e B)
- Enunciado em `p.enunciado` (o cabeçalho da prova em itálico) e os itens em `ul.itens` (`<li><b>A)</b> …</li>`).
- Item de outro assunto: `li.fora`, com "(Fica para …)" em itálico, como na `energia-3`.
- No lugar das alternativas, **uma** linha-resposta: `<ol class="alternativas"><li data-passo="2" data-em="2:certo"><b>✓</b><span>A) … · B) …</span></li></ol>`.
- Resolução:
  - passos por item;
  - `p.resposta` terminando em "**(Discursiva: sem letra.)**";
  - `ul.erros` com um "Erro comum" por item.
- Notas:
  - a pontuação oficial, quando a UFJF publicou;
  - se não publicou, o "**Critério sugerido pelo Quarks**" (por exemplo, metade pela montagem, metade pelo resultado com unidade);
  - a linha do código.

### 1.6 Bloco "Questões do PISM" (fim de cada capítulo)
- Arquivo `<capitulo>-pism.html` ou `<capitulo>-pism-k.html`.
- Cabeçalho: `assunto` = nome do capítulo, `parte` = "Questões do PISM" (ou "Questões do PISM · Parte k de N"), `titulo` = "Questões do PISM", sem `scripts`.
- Capa:
  - `p.aula` "Capítulo · Questões do PISM · Parte k de N";
  - `h1` "Questões do PISM";
  - `p.sub` com os temas;
  - emblema da folha de prova.
- **Uma oficial por tela**, com o rótulo "PISM II 2024 · Questão 12". A ordem e a fonte vêm do campo `questoes` do capítulo no cronograma, com `ed`, `q`, `cod` e `sub`. O "Fonte" do topo lista todas as questões.
- Figuras redesenhadas em SVG.
- Resolução completa em todas.
- "A seguir" para o próximo bloco ou para a 1ª parte do capítulo seguinte.
- Proposta da outra pessoa (`estudo-questoes.md`): **14 blocos** com 84 oficiais. São 99 oficiais do Módulo II, 26 delas na prova do PISM III, quase todas de Oscilações e ondas.

### 1.7 Animações (padrão desde 01/11/2026)
- **Como o motor roda** (`motor/aula.js`):
  - quando o clique chega a `data-anima-passo` (0 = já ao abrir a tela), chama `QuarksAnimacoes[nome].roda(el, voltando)` uma vez;
  - ao voltar antes desse clique ou ao trocar de tela, chama `zera(el)`;
  - o último clique da tela leva em conta o `data-anima-passo`;
  - com `prefers-reduced-motion`, o CSS do motor desliga todas as animações de CSS (`animation: none !important`), e a figura fica no estado de base (na `energia-3`, o balanço parado a 60°); as de JS têm de se desligar sozinhas.
- **Formato dos arquivos de JS** (todos os 20 da Física fazem igual):
  - `window.QuarksAnimacoes = window.QuarksAnimacoes || {};` e uma IIFE;
  - uma fábrica `registra(nome, monta, tParado)` (ou `anima(nome, monta, desenha, ciclo, tParado)` no IF) que devolve `{inicia, roda, zera}`;
  - `roda` confere `matchMedia("(prefers-reduced-motion: reduce)")` e, se for o caso, desenha o quadro parado `tParado`, escolhido para já contar a ideia;
  - o laço usa `requestAnimationFrame` limitado a cerca de 30 quadros por segundo e para quando a tela muda (contador `box._vez`);
  - `inicia` é registrado no `DOMContentLoaded` para desenhar o quadro inicial;
  - as opções ficam no próprio elemento: `data-w` e `data-h` (tamanho) e outras (`data-nivel`, `data-modo`, `data-curvas`, `data-tipo`…).
- **Cabeçalho de comentário do arquivo:** a lista de cada nome com o que mostra e os números da apostila (modelo: `pism1/animacoes-circular.js` e `if/animacoes-termologia.js`).
- **Nomes com prefixo do arquivo**, únicos no curso: `en-`, `din2-`, `circ-`… no PISM I; `termo-`, `opt-`, `ondas-` no IF.
  - O `scripts` do cabeçalho é lido em relação à pasta da parte. **Nunca liste `../if/animacoes-*.js` nem `../pism1/…`**: copie para `aulas/fisica/pism2/` e troque o prefixo, para uma mudança num curso não mexer no outro.
- **Regras de conteúdo** (`CLAUDE.md`):
  - a figura se move **mostrando o conteúdo**, nunca como enfeite;
  - só na tela aberta e depois que a figura aparece;
  - texto, caixas, alternativas e a área de resolução ficam parados;
  - movimentos lentos e pequenos (vibração de 1 a 2 px, voltas de 20 a 30 s, ciclos de 4 a 7 s), sem piscar;
  - **nada na zona da câmera**;
  - nas questões, só o movimento que ajuda a ler a figura;
  - tudo funciona sem internet;
  - **antes de entregar, grave um vídeo curto** com o Playwright (`executable_path="/usr/bin/google-chrome"`, `window.QuarksSlides.mostra(i, passo)`).
- **Zona da câmera:** nada abaixo de y = 720 à esquerda de x = 620 (moldura 480 × 270 em X = 40, Y = 770). Figura animada larga (`data-w` 1760) tem de deixar esse canto vazio: ponha o desenho à direita ou acima.

### 1.8 O que `scripts/verificar_tudo.py` e o `build.py` exigem
**A verificação (`regras_da_parte`) falha se:**
- o cabeçalho falta, não é JSON válido ou não tem algum dos campos `disciplina`, `curso`, `assunto`, `parte` e `titulo`;
- a disciplina ou o curso são desconhecidos ou não batem com a pasta (`aulas/fisica/pism2/` ↔ `"fisica"`, `"PISM II"`);
- a disciplina não tem cor em `motor/aula.css` (a Física tem: `--d` #0F8B8D);
- um script listado não existe;
- **a parte não é achada no cronograma** (`lugar_no_plano`, abaixo);
- as `<section>` estão desbalanceadas;
- a 1ª tela não é capa com `h1`, ou a última não é capa com "A seguir";
- falta `data-nome` em alguma tela;
- numa questão, falta `.area-resolucao`, `.pilula-pausa`, `.painel-questao` ou as alternativas, não há **exatamente um** `certo`, falta `aside.resolucao` ou falta `.dados`, `.passos` ou `.resposta`;
- a palavra "aula" aparece fora das questões;
- o `node --check` acusa erro (motor, animações e scripts embutidos);
- o nome do Quarks aparece com artigo feminino, há marcadores de conflito, chaves ou senhas, ou há `config.php` ou `*.sqlite` no repositório;
- o `build.py --check` acusa diferença (`saida/` e `../quarks-gestao/slides` iguais ao build).

**A verificação NÃO confere** (confira à mão ou com o Playwright):
- notas em toda tela;
- `.atencao` e `.erros` na resolução;
- tamanho dos passos;
- letra mínima;
- **zona da câmera**;
- animação citada e não registrada;
- código do banco nas notas;
- rótulo;
- se o "A seguir" bate com a próxima parte (dois erros achados na Física do PISM I, seção 7);
- se a capa bate com o cabeçalho.

**Como `lugar_no_plano` (build.py, linha 253) casa cada arquivo com `planejamento/cronograma.json`, chave `pism2/fisica`:**
- **"Parte k de N":** o `assunto` tem de ser **exatamente** o `t` do subcapítulo. O arquivo casa com a k-ésima entrada que tem esse `t`, procurando nos capítulos em ordem; o N não é conferido. Mudou o nome no cronograma? O `assunto` das partes muda junto, e o cronograma vem antes da primeira parte.
- **Subcapítulo de parte única:** `parte` = "Parte única", `assunto` = **nome do capítulo** e `titulo` = **nome do subcapítulo**. Exemplo: `"assunto": "Fluidos", "parte": "Parte única", "titulo": "Princípio de Pascal"`.
- **Bloco:** `assunto` = nome do capítulo. Sem o campo `questoes` no capítulo, todo bloco cai no item único "pism" (o "Parte k" é ignorado). Com 2 ou mais blocos, o capítulo precisa de `questoes: [{q: [{ed, q, cod, sub}, …]}, …]`, e o `sub` de cada questão é o `t` do subcapítulo.
- **Armadilhas do cronograma atual do PISM II:**
  - o capítulo se chama "**Ótica**", e a apostila, o banco e a trilha (`editais.json`) dizem "**Óptica**";
  - "Refração **da luz**" e "Lentes **esféricas**" não são os nomes da apostila nem do banco ("Refração", "Lentes");
  - Instrumentos ópticos é um tópico de "Visão humana", e na apostila é o subcapítulo 7.7;
  - Cor vem antes de Espelhos planos, e na apostila vem depois de Refração.
  - Decida os nomes **antes** da primeira parte (seção 8), senão a parte cai em "Outros" no sistema e a verificação falha.
- Parte casada aparece no catálogo da gestão depois de `python3 build.py --sistema ../quarks-gestao/slides`, de commit nos dois repositórios e da publicação da gestão (subir `APP_VERSAO`).

### 1.9 Rodado hoje (06/12/2026)
- `python3 scripts/verificar_tudo.py`: **tudo certo, 1 aviso** (12 s).
  - `ok` build.py --check: "saida/ bate com o build; os slides da gestão batem com o build";
  - `ok` regras das 300 partes;
  - `ok` node --check em 66 scripts;
  - `ok` nome masculino, sem conflitos e sem segredos;
  - aviso: as mesmas 4 pendências conhecidas antigas (`eletricidade-questoes-if` e `estatistica-questoes-if` sem "A seguir"; `leis-ponderais` com 2 questões sem alternativas).
- A trava já estava ligada (`core.hooksPath = scripts/ganchos`) e o `git status` continuou limpo.

---

## 2. Hidrostática: o que os slides já cobrem
- **Nenhuma parte de slide cobre Fluidos.** O cronograma `pism1/fisica` termina na Estática (Equilíbrio do ponto material e do corpo extenso, com Máquinas simples) e não tem Hidrostática. Uma busca por "empuxo", "Stevin", "Pascal" e "hidrost" nas 107 partes da Física (PISM I e IF) só acha Arquimedes citado pela alavanca (`corpo-extenso-2`, `maquinas-simples-2`).
- O IF também não tem Hidrostática.
- Conclusão: **o capítulo 1 Fluidos do PISM II entra inteiro e novo**, sem duplicar nada e sem deixar buraco no PISM I. Os laboratórios do PISM I na gestão (`fisica/pism1/hidrostatica.html`, `empuxo.html`, `pascal.html`) servem só de ideia.
- Cuidado com a numeração no comentário "Fonte": a teoria de Fluidos é a do "cap. 6 do PISM I" (6.1 a 6.5), que se confunde com o cap. 6 Termologia do PISM II (6.1 Termometria…). Escreva sempre "apostila **PISM I**, Física, cap. 6 Hidrostática e Hidrodinâmica, 6.2 Teorema de Stevin".

---

## 3. O que dá para reaproveitar

### 3.1 Física do IF (`aulas/fisica/if/`): Termologia, Óptica e Ondas
**Comum a todas:** já têm capa, "A seguir", notas em toda tela, resolução completa com "Destaque no quadro" e `erros`, e o código FIS- nas notas. **Fora do padrão atual:**
- `data-nome` só "Questão N";
- rótulo "Modelo IF";
- passos de 31 a 45 letras, alguns com título em negrito;
- "Fonte" curto;
- nenhuma discursiva;
- o nível é o do IF, qualitativo: não há Snell, Gauss, Fourier, calorimetria, dilatação, gases, 1ª lei, MHS nem estacionárias;
- **temperatura com θ** (θ_C, θ_F), e a apostila do PISM II usa **T** (T_C, T_F, T_K) e guarda θ para ângulo;
- **zona da câmera:** em 12 das 17 partes medidas, pelo menos uma tela tem uma caixa que passa de y = 720 à esquerda de x = 620 (de 724 a 760). É sobretudo o `.resumo` do IF e caixas de SVG; confira na imagem, porque a caixa do SVG pode ter área vazia.

**Conclusão:** nenhuma parte do IF serve inteira. Aproveitam-se as **animações** (copiadas e renomeadas), os **desenhos em SVG** e alguns ganchos. Texto, exemplos e números saem da apostila do PISM II.

| Arquivo | Tema | Telas | Questões | Animações | Serve para (PISM II) |
|---|---|---|---|---|---|
| `temperatura-calor-1` | Temperatura, calor, sensação térmica, equilíbrio | 14 | 3 Modelo IF | `termo-agitacao`, `termo-equilibrio` | Termometria 1: as duas animações, "Do jeito certo"; o gancho "Piso ou tapete?" serve à atenção "Piso frio, tapete morno" da 6.5 |
| `temperatura-calor-2` | Escalas e conversão | 18 | IF 2015 + 2 Modelo IF | `termo-escalas` | Termometria 1 e 2: "Pontos fixos", "De onde vem a fórmula", tabela das escalas. Trocar θ por T; faltam escala arbitrária e função termométrica. Câmera: telas 7 e 17 |
| `propagacao-calor-1` | Condução, convecção, irradiação | 16 | IF 2023 + 2 Modelo IF | `termo-conducao`, `termo-conveccao` | Propagação do calor 1 e 2: as duas animações; faltam fluxo e Lei de Fourier |
| `propagacao-calor-2` | Superfícies ao Sol, garrafa térmica, estufa | 17 | 4 (2 do IF) | só CSS | Propagação 2: "Garrafa térmica", "Refletir ou absorver". Câmera: tela 16 |
| `combustiveis-maquinas-termicas` | Máquina a vapor e combustíveis | 17 | 3 Modelo IF | `termo-motor` | Termodinâmica (máquinas térmicas): a animação e "Sem diferença de temperatura, para"; combustíveis e etanol ficam fora |
| `luz-cores-1` | Fontes, meios, propagação, sombra | 11 | 3 Modelo IF | `opt-fotons`, `opt-sombra` | Princípios da óptica geométrica 1 e 2. Câmera: tela 5 |
| `luz-cores-2` | Cores da luz e dos objetos | 10 | IF 2013 + 2 | `opt-fotons` | Cor: "Somando luzes", "A maçã no palco". Câmera: tela 3 |
| `reflexao-refracao-1` | Reflexão, espelho plano, esféricos, raios notáveis | 17 | 2 | `opt-fotons`, `opt-reflexao` | Espelhos planos 1 e Espelhos esféricos 1 (SVG dos raios notáveis e das imagens do côncavo) |
| `reflexao-refracao-2` | Refração, piscina, dispersão | 9 | 2 | `opt-fotons` | Refração (dioptro: "A piscina engana") e Cor (dispersão). É a mais densa (88 palavras por tela) |
| `lentes-1` | Lentes e imagens | 12 | 3 | `opt-fotons`, `opt-lupa` | Lentes 1 e 2 |
| `lentes-2` | Lupa, microscópio, luneta, câmera | 12 | 3 | `opt-fotons` | Instrumentos ópticos |
| `olho-humano` | Olho, miopia, hipermetropia | 13 | 3 | `opt-fotons` | Visão humana |
| `sistema-sol-terra-lua-2` (Astronomia) | Fases da Lua e eclipses | 16 | 3 | `fases-lua` | Princípios 2 (Eclipses) |
| `ondas-som-1` | Onda, corda, elementos, v = λf | 18 | IF 2015 + 2 | `ondas-lago`, `ondas-traco` | Ondas 1. Câmera: tela 3 |
| `ondas-som-2` | Som, qualidades, eco, sonar, dB | **23** | 2 do IF + 1 | `ondas-ar`, `ondas-eco`, `ondas-traco` (3 curvas: grave e agudo, forte e fraco, timbre) | Acústica 1 e 2. Passa do teto de 20 telas |
| `ondas-eletromagneticas-1` | Espectro | 14 | IF 2014 + 2 | `ondas-espectro` | Ondas (Espectro eletromagnético). Câmera: tela 6 |
| `ondas-eletromagneticas-2`, `radiacoes-saude` | Telecomunicações, radiações | 13, 16 | 3, 3 | só CSS | Quase nada: é conteúdo do PISM III |
| `termologia-`, `optica-`, `ondas-questoes-if` | blocos do IF | 8, 7, 8 | 6, 5, 6 | — | Nada (questões oficiais do IF) |

### 3.2 Animações prontas que dá para copiar (e adaptar aos números da apostila do PISM II)
| Origem | Nome | O que mostra | Vai para |
|---|---|---|---|
| IF `animacoes-termologia.js` | `termo-agitacao`, `termo-equilibrio`, `termo-escalas`, `termo-conducao`, `termo-conveccao`, `termo-motor` | agitação fria e quente; calor do quente para o frio; três termômetros juntos; agitação passando na barra; panela em convecção; máquina a vapor | Termometria, Propagação, Termodinâmica |
| IF `animacoes-optica.js` | `opt-fotons`, `opt-reflexao`, `opt-sombra`, `opt-lupa` | pontinhos de luz em `path.raio`; i = r; sombra e penumbra; lupa sobre o texto | Princípios, Espelhos planos, Lentes e Instrumentos |
| IF `animacoes-ondas.js` | `ondas-traco`, `ondas-lago`, `ondas-ar`, `ondas-eco`, `ondas-espectro` | onda que anda e ponto que só sobe e desce; anéis no lago; compressões do ar; eco; λ ao longo do espectro | Ondas, Acústica |
| IF `animacoes-astronomia.js` | `fases-lua` | Lua em volta da Terra | Eclipses |
| PISM I `animacoes-energia.js` | `en-oscilador`, `en-forca-area` | massa-mola com Ec e Epe no gráfico E × x; área do gráfico F × d se pintando | Energia no MHS; trabalho do gás (área no p × V) |
| PISM I `animacoes-dinamica.js` / `-dinamica2.js` | `din-mola`, `din2-pendulo` | Lei de Hooke; pêndulo com tração e peso | MHS (massa-mola, pêndulo simples) |
| PISM I `animacoes-circular.js` | `circ-mcu` | ponto em MCU com v, a e ângulo | MHS como projeção do MCU (fase inicial) |
| PISM I `animacoes-graficos.js` | `graf-mov` | móvel na pista e ponto correndo os gráficos | Gráficos x × t, v × t e a × t do MHS |
| Química PISM I `animacoes-qui-a.js` | `qa-particulas` (modos `gas`, `seringa`, `evaporacao`, `ebulicao`, `aquecimento`), `qa-afunda` | partículas nos estados; seringa; curva de aquecimento com patamares e ponto correndo; objetos que param na coluna pela densidade | Teoria cinética e gases, Mudanças de fase, Densidade e Flutuação |

### 3.3 Ideias de fora (não copie o código)
- **Teoria do Portal da Física do PISM II** (gestão 25.86): 18 animações em `quarks-gestao/fonte/estudos-ui.js` (linhas 8593 a 10200): `escalas`, `dilatacao`, `trocas`, `aquecimento`, `conveccao`, `gases`, `ciclo`, `maquina`, `eclipse`, `espelho`, `esferico`, `snell`, `lente`, `olho`, `stevin`, `prensa`, `empuxo`, `continuidade`. Mais 2 em `apostilas/pism2/fisica/portal/animacoes.js` (`pulso`: ponta fixa e livre; `estacionaria`: harmônicos 1 a 4).
- **Laboratórios da gestão:** 30 simuladores em `laboratorios/fisica/pism2/` (termometria, dilatação, calorimetria, mudanças de fase, fases, transmissão, gases, primeira lei, máquinas, luz, cores, reflexão, espelhos esféricos, refração, reflexão total, lentes, instrumentos, visão, MHS, pêndulo, ondas, fenômenos ondulatórios, corda, tubos, acústica, ressonância, Doppler) e 3 de Hidrostática no PISM I.
- Os dois grupos são **canvas interativos** (tocar e pausar, controles, outro ritmo). Os slides são SVG, sem botões, lentos e sem internet: use só a ideia da cena.

### 3.4 Figuras da apostila do PISM II
- São **PNG feitos em Python** (`figuras/term-a…d_figuras.py`, `opt-a…d`, `ond-a…c`, `cap06a/b`, `cap07a/b`, `cap08a/b`; da Hidrostática, `pism1/fisica/figuras/hid_figuras.py` e `cap05b/c_figuras.py`).
- **Os slides não usam imagem**: toda figura é SVG embutido (o `build.py` só embute o símbolo e o logo). Use o PNG e o script como referência de geometria e de números e **redesenhe em SVG** nas cores da Física (#0F8B8D, roxo, carvão; nunca azul-marinho).
- Figuras citadas no texto: Termologia 46, Óptica 76, Ondulatória 36 e Hidrostática 12. Por subcapítulo, de 3 (Calorimetria, Estudo dos gases) a 15 (Espelhos esféricos, Ondas). **6.1 Densidade e pressão não tem nenhuma.**
- A pasta tem 214 arquivos. Os `cap06-`, `cap07-` e `cap08-` que o texto não cita são de antes de 08/11 e estão sem uso (`plano.md`): use só as figuras citadas por `[IMAGEM: …]`.

---

## 4. Animações propostas por subcapítulo
Arquivos novos em `aulas/fisica/pism2/`, cada um com prefixo próprio, diferente dos do IF e do PISM I: `animacoes-fluidos.js` (`fl-`), `animacoes-termica.js` (`te-`), `animacoes-calor.js` (`ca-`), `animacoes-gases.js` (`ga-`), `animacoes-luz.js` (`lu-`), `animacoes-imagens.js` (`im-`, um só "motor de raios" para espelhos esféricos, lentes, instrumentos e olho, com `data-tipo`), `animacoes-mhs.js` (`mh-`) e `animacoes-ondas.js` (`on-`). Os números vêm dos exemplos da apostila, com o nome deles entre aspas. Meta: pelo menos uma animação de conteúdo por parte.

**Cap. 1 Fluidos** (`fl-`)
- **Densidade e pressão:**
  - `fl-tijolo`: o mesmo bloco tomba de uma face para outra; a área de apoio muda e o mostrador de pressão muda com o mesmo peso ("Um bloco, duas pressões"; atenção "Pressão não é força").
  - `fl-canudo`: ao sugar, a pressão no canudo cai e o ar de fora empurra o suco (atenção "Ninguém puxa o suco").
  - `fl-balanca`: massas iguais em volumes diferentes (atenção "Mais denso não é mais pesado"; pode partir de `qa-afunda`).
- **Teorema de Stevin:**
  - `fl-mergulho`: o mergulhador desce, o manômetro sobe 1 atm a cada 10 m e um ponto corre a reta p × h ("Mergulho a 20 m", 3 atm).
  - `fl-vasos`: vasos de formas diferentes enchem até a mesma altura, com a mesma pressão no fundo (atenção "Só a profundidade importa").
  - `fl-tubo-u`: o óleo entra num ramo e os níveis se ajustam até d₁h₁ = d₂h₂ ("Óleo e água no tubo em U"; atenção "A horizontal certa").
  - `fl-torricelli`: o mercúrio desce no tubo até 76 cm ("Quanto vale 76 cm de mercúrio").
- **Princípio de Pascal:**
  - `fl-prensa`: o êmbolo pequeno desce muito e o grande sobe pouco (A₁h₁ = A₂h₂), com as setas F₁ e F₂ e a mesma pressão em todo o óleo ("Elevador de posto", "Quanto o êmbolo pequeno desce"; atenção "A prensa não cria energia").
- **Empuxo:**
  - `fl-arquimedes`: a pedra no dinamômetro entra no copo cheio, a água transborda e a leitura cai de 20 N para 15 N (figura `hid-transbordamento`, legenda corrigida em 16/11).
  - `fl-pressoes`: setas de pressão maiores na face de baixo; a soma não muda com a profundidade (atenção "O empuxo não depende do material").
  - `fl-flutua`: o cubo de madeira afunda até V_sub/V = d_c/d_L e balança 1 a 2 px ("Cubo de madeira na água"; base `qa-afunda`).
- **Hidrodinâmica:**
  - `fl-continuidade`: pontinhos andam mais depressa no trecho fino e o mesmo número passa por segundo em cada seção ("Dedo na mangueira", "Cano que afina").
  - `fl-bernoulli`: nos dois tubinhos, a água sobe menos no trecho estreito (figura `hid-bernoulli`; atenção "Ar rápido não puxa").
  - `fl-vazao`: o balde enche contra o relógio ("Balde e piscininha").

**Cap. 2 Temperatura e calor** (`te-`, `ca-`)
- **Termometria:**
  - `te-agitacao`, `te-equilibrio` e `te-escalas`: cópias de `termo-*` do IF; em `te-escalas`, troque θ por T e marque o −40 de "Onde C e F se encontram".
  - `te-escala-x`: a coluna entre os pontos fixos e a escala inventada ao lado, que é a função termométrica ("Termômetro sem marcas", "A escala da Bia").
- **Dilatação térmica:**
  - `te-ponte`: a barra cresce (exagerada), a junta fecha e o gráfico L × T sai com o eixo fora do zero ("A junta da ponte"; atenção "O eixo não começa no zero").
  - `te-bimetal`: a lâmina bimetálica curva.
  - `te-furo`: o furo da chapa cresce junto (atenção "O furo não encolhe").
  - `te-frasco`: o líquido transborda, que é a dilatação aparente ("Frasco cheio no fogo").
  - `te-lago`: a água a 4 °C desce e o gelo fica por cima (dilatação anômala).
- **Calorimetria:**
  - `ca-chama`: duas panelas na mesma chama; o termômetro do menor c sobe mais depressa e o gráfico T × Q sai com inclinações diferentes ("Mesmo calor, outro resultado", "Lendo o gráfico do aquecimento").
  - `ca-joule`: as pás giram com o peso que desce e a água esquenta ("A bala que esquenta").
  - `ca-trocas`: no calorímetro, as duas temperaturas se encontram no equilíbrio e as barras de Q cedido e recebido têm o mesmo tamanho ("Banho no ponto", "Qual é o metal"; atenção "Sinal de quem cede").
- **Mudanças de fase:**
  - `ca-curva`: cópia de `qa-particulas` no modo `aquecimento`, com a curva da apostila (`term-b-curva-aquecimento`). O ponto para nos patamares enquanto as partículas mudam de arranjo ("Lendo uma curva de aquecimento").
  - `ca-gelo-suco`: o gelo derrete e o suco esfria até 0 °C, com o teste "derrete tudo ou não" ("Gelo no suco", "Quando sobra gelo").
  - `ca-diagrama`: o ponto anda no diagrama de fases; a panela de pressão sobe a ebulição; a curva de fusão da água é inclinada ("Patinação e pressão", "No diagrama do gás carbônico").
  - `ca-evapora`: só as partículas mais agitadas escapam (de `qa-particulas`).
- **Propagação do calor:**
  - `ca-conducao` e `ca-conveccao`: cópias do IF.
  - `ca-fourier`: pacotinhos de energia atravessam a parede, e com o dobro da espessura vai a metade do fluxo ("Parede de tijolo", 600 W → 300 W).
  - `ca-brisas`: a brisa marítima de dia e a terrestre à noite.
  - `ca-garrafa`: a radiação refletida nas paredes espelhadas, com o vácuo sem condução nem convecção.

**Cap. 3 Gases e termodinâmica** (`ga-`)
- **Estudo dos gases:**
  - `ga-cinetica`: partículas batem nas paredes; aquecidas, batem mais e a pressão sobe (base `qa-particulas` nos modos `gas` e `seringa`; atenção "Energia igual, velocidade não").
  - `ga-isoterma`: na seringa tampada, o ponto anda na hipérbole p × V ("Seringa tampada").
  - `ga-isobarica` e `ga-isocorica`: o êmbolo livre sobe ao aquecer (V ∝ T); no frasco fechado, o manômetro sobe ("Aquecer de 27 °C a 177 °C", "Válvula de segurança"; atenção "Temperatura em Celsius dá errado").
- **Termodinâmica:**
  - `ga-trabalho`: o êmbolo sobe e a área sob a curva p × V se pinta (ideia de `en-forca-area`; "Expansão e compressão", "Pressão variando").
  - `ga-caminhos`: dois caminhos com áreas diferentes e o mesmo ΔU (atenção "O trabalho depende do caminho").
  - `ga-adiabatica`: a bomba de bicicleta esquenta, com Q = 0 (atenção "Adiabática não é isotérmica").
  - `ga-ciclo`: o ponto percorre ABCDA e a área interna se pinta; no sentido horário é motor, no anti-horário é geladeira ("Trabalho e potência de um ciclo").
  - `ga-maquina`: setas Q₁, τ e Q₂ com largura proporcional (base `termo-motor`; "Usina termelétrica", "Do rendimento ao calor").
  - `ga-geladeira`: as mesmas setas invertidas ("Uma geladeira em funcionamento"; atenção "Porta aberta não esfria a cozinha").
  - `ga-carnot`: duas isotermas e duas adiabáticas, com o rendimento 1 − T₂/T₁ ("Promessa de inventor"; atenção "Kelvin no Carnot").
  - `ga-expansao`: o gás ocupa o vácuo e não volta sozinho ("Calor que desce, entropia que sobe": entropia fora dos descritores, mantida pela regra do conteúdo completo).

**Cap. 4 Óptica** (`lu-`, `im-`)
- **Princípios da óptica geométrica:**
  - `lu-raios`: cópia de `opt-fotons`, com feixes paralelo, convergente e divergente e dois feixes que se cruzam sem se perturbar.
  - `lu-sombra`: cópia de `opt-sombra` ("A sombra do disco").
  - `lu-eclipse`: os cones de sombra e penumbra da Lua varrem a Terra; depois, a Lua entra na sombra da Terra (atenção "Fase da Lua não é eclipse").
  - `lu-camara`: ao aproximar a câmara escura, a imagem invertida cresce ("A que distância está o prédio", "Aproximando a câmara").
- **Espelhos planos:**
  - `lu-reflexao`: cópia de `opt-reflexao` (atenção "O ângulo é com a normal").
  - `lu-imagem`: o espelho anda d e a imagem anda 2d ("O poste no retrovisor").
  - `lu-rotacao`: o espelho gira α e o refletido gira 2α ("Espelho que gira"; atenção "Dobro em relação a quê").
  - `lu-campo`: o observador se aproxima e o campo visual muda ("A árvore atrás de você"; a banca cobra a construção).
  - `lu-diedro`: o ângulo fecha de 90° para 60° e 45° e as imagens aparecem, 3, 5 e 7 ("Bailarinas entre espelhos").
- **Espelhos esféricos:**
  - `im-espelho`: o objeto anda de além de C até dentro de F, os raios notáveis se redesenham e a imagem muda de real menor para igual, maior, imprópria e virtual, com p, p' e A ao lado; com `data-tipo="convexo"`, a imagem é sempre virtual, direita e menor ("Objeto entre C e F", "Retrovisor convexo"; atenção "Convexo nunca dá imagem real").
  - `im-foco`: o feixe paralelo converge no foco do côncavo e parece sair do foco do convexo.
- **Refração:**
  - `lu-snell`: o raio passa por 0°, 30°, 45° e 60° e o refratado acompanha, mais perto da normal no meio mais refringente ("Luz na água e no vidro"; só ângulos notáveis).
  - `lu-limite`: a incidência cresce até L, o refratado fica rasante e depois só há reflexão; a fibra óptica guia a luz (atenção "Só do mais para o menos").
  - `lu-dioptro`: o peixe parece mais raso e a gaivota, mais alta ("Piscina e gaivota").
  - `lu-lamina` e `lu-prisma`: o desvio lateral na lâmina e o desvio no prisma ("Bloco de vidro", "Prisma de 60°").
- **Cor:**
  - `lu-cor`: a luz do palco muda e a bandeira muda de cor ("A bandeira no palco"; atenção "Corpo preto não é ausência de luz").
  - `lu-rgb`: holofotes que se somam ("Dois holofotes"; atenção "Luz não é tinta").
  - `lu-dispersao`: o violeta desvia mais que o vermelho, e a gota forma o arco-íris (atenção "Quem desvia mais"; "Onde procurar o arco-íris").
- **Lentes:**
  - `im-lente`: o mesmo motor, com `data-tipo` convergente ou divergente e o objeto passando por 2F e F ("Imagem ampliada na parede", "Objeto e tela a 90 cm").
  - `im-feixe`: o feixe converge ou diverge; com meia lente coberta, a imagem fica inteira e mais fraca (atenção "Meia lente coberta").
- **Instrumentos ópticos:**
  - `im-associacao`: a imagem da objetiva vira o objeto da ocular, no microscópio e na luneta ("Duas lentes separadas", "Objetiva e ocular", "A Lua na luneta").
  - `im-lupa`: cópia de `opt-lupa` ("A lupa do relojoeiro").
  - `im-projetor`: o slide na tela ("Slide na tela").
- **Visão humana:**
  - `im-olho`: o objeto se aproxima e o cristalino acomoda; no míope, a imagem fica antes da retina e a divergente corrige; no hipermetrope, fica depois e a convergente corrige ("Quanto o olho acomoda", "Receita para miopia"; atenção "Vista cansada não é hipermetropia").

**Cap. 5 Oscilações e ondas** (`mh-`, `on-`)
- **Movimento harmônico simples:**
  - `mh-mola`: a seta F = −kx aponta sempre para o centro; com duas amplitudes, o período é o mesmo (base `din-mola`; atenção "O período não depende da amplitude").
  - `mh-mcu`: a sombra do ponto em MCU faz o MHS, com a fase inicial na convenção anti-horária da apostila (base `circ-mcu`).
  - `mh-graficos`: x, v e a contra t junto com o bloco (base `graf-mov`; "Do gráfico para a equação").
  - `mh-energia`: base `en-oscilador`, com "Energia e velocidade máxima" e "Onde as energias se igualam".
  - `mh-pendulo`: o pêndulo de L e o de 4L, com o dobro do período; na Lua, fica mais lento (base `din2-pendulo`; "O mesmo pêndulo na Lua", "Medindo a gravidade").
- **Ondas:**
  - `on-corda`: cópia de `ondas-traco`; o ponto só sobe e desce, com v = λf ("Corda de 5 m"; atenção "Onda na água não leva a água").
  - `on-pulso`: o pulso volta invertido na ponta fixa e não na livre; na corda grossa e fina, o refratado nunca inverte (ideia do `pulso` do Portal).
  - `on-raso`: do fundo para o raso, λ e v diminuem e f fica ("Do fundo para o raso").
  - `on-difracao`: a frente plana vira circular na fenda (atenção "Difração não é refração").
  - `on-interferencia`: dois pulsos se somam e seguem; duas fontes no tanque formam as linhas nodais ("Duas fontes num tanque").
  - `on-estacionaria`: nós parados e ventres, harmônicos 1 a 4 ("Quatro fusos"; atenção "Nó a nó é meio comprimento").
  - `on-polarizacao`: o filtro deixa passar ou barra a onda (atenção "Som não se polariza").
  - `on-espectro`: cópia de `ondas-espectro`.
- **Acústica:**
  - `on-ar` e `on-eco`: cópias do IF ("O sonar do navio").
  - `on-qualidades`: as três curvas de `ondas-traco` do IF (atenção "Som alto não é som forte").
  - `on-cordas`: harmônicos do violão, com fₙ = n·v/2L; apertar no traste encurta L ("A corda do violão", "Onde apertar a corda").
  - `on-tubos`: tubo aberto e tubo fechado (atenção "Tubo fechado só tem ímpares").
  - `on-batimento`: a amplitude pulsa ("Afinando com o diapasão").
  - `on-doppler`: as frentes ficam comprimidas na frente da ambulância ("A ambulância que passa", "O ciclista e a sirene"; atenção "O som não vai ficando mais agudo").
  - `on-ressonancia`: um diapasão faz vibrar outro de mesma frequência.

São cerca de 80 nomes para cerca de 77 partes. Os que vêm de cópia (perto de 20) adiantam a Termologia, a Óptica e as Ondas; Fluidos, Gases, Espelhos esféricos, Refração, Lentes e MHS pedem desenho novo.

---

## 5. Checklist para quem for criar cada parte (Física do PISM II)

**Antes**
- [ ] Ler na apostila os blocos "Teoria: …" da parte (Fluidos: `apostilas/pism1/fisica/cap06-hidrostatica-e-hidrodinamica.md`; o resto: `apostilas/pism2/fisica/cap06/07/08`), com as definições, as deduções, os exemplos (nome e números), as atenções, "dica Como cai", "saiba" e o resumo. **Conteúdo completo**, inclusive os excessos já decididos: Mayer, entropia, Bernoulli, Young qualitativo e a equação dos fabricantes só no "saiba".
- [ ] Notação da apostila (`plano.md`):
  - **T** para temperatura (nunca θ, que é ângulo); 273 nas contas; kelvin sem grau;
  - τ = trabalho **do gás**; Q₁ e Q₂ em módulo; η;
  - óptica: θ_i, θ_r, θ₁, θ₂, o, i, p, p', f, R = 2f, A = −p'/p, "Referencial de Gauss", n = c/v, sen L = n_menor/n_maior, V = 1/f (di);
  - MHS e ondas: x, φ₀, ω, y, A, λ, f, T, v = λf;
  - vazão Q (o mesmo Q do calor; os contextos não se misturam);
  - `\operatorname{sen}`;
  - **só ângulos notáveis**.
- [ ] 3 questões (2 a 4):
  - Modelo PISM II do lote do subcapítulo (`apostilas/questoes/modelos/pism2/fisica/pism2-fisica-<sub>[-n1|-n2|-portal].md`);
  - oficial que sobrou dos blocos (lista do `estudo-questoes.md` e, depois, de `planejamento/questoes-pism2.md`);
  - na falta, Modelo Livros (`sala-cNN`), Modelo IF ou lote AE, com o motivo nas notas.
  - **Nunca gêmea**, nunca questão de outra parte nem de bloco. Evite as Modelo IF que já estão nos slides do IF (o código está nas notas deles).
  - Uma das questões testa a frase-armadilha; pelo menos uma discursiva a cada 2 ou 3 partes.

**Arquivo**
- [ ] `aulas/fisica/pism2/<assunto>-<k>.html` (bloco: `<capitulo>-pism[-k].html`). A pasta ainda não existe. Não renomeie depois de publicado: o id `fisica/pism2/<arquivo>` guarda progresso e gravações.
- [ ] Cabeçalho com `"curso": "PISM II"` e o `assunto` igual ao `t` do cronograma (parte única: capítulo e subcapítulo; seção 1.8). Nunca "aula" nos campos.
- [ ] "Fonte" completo: apostila (curso, capítulo e seção), blocos, nome e números de cada exemplo e atenção, cada questão com lote, m0kk, FIS- e gabarito, e as animações.

**Telas (12 a 20, cerca de 65 palavras por tela)**
- [ ] Capa: "Física · PISM II", "Assunto · Parte k de N", `h1`, `sub`, emblema com significado e notas de roteiro.
- [ ] "Para começar" com o gancho da apostila.
- [ ] Conteúdo:
  - definição em `caixa-fundamental`;
  - no máximo duas frases por caixa;
  - fórmula em `.contas .eq`;
  - unidade com `\text{}`: grau como `{}^{\circ}\text{C}` ou `°\text{C}` (escolha uma grafia e mantenha);
  - figura em SVG redesenhada da apostila.
- [ ] Exemplos da apostila com os mesmos números, **um clique por linha**, `pilula-resposta` e o nome do exemplo nas notas.
- [ ] Frase-armadilha numa `caixa-atencao`.
- [ ] Pelo menos uma animação de conteúdo em JS:
  - no arquivo do grupo (seção 4), com `data-anima` e `data-anima-passo`;
  - `prefers-reduced-motion` com quadro parado que conta a ideia;
  - só na tela ativa, lenta;
  - nada abaixo de y = 720 à esquerda de x = 620;
  - nada de SMIL.
- [ ] Questões: `data-nome` "Questão N · assunto"; rótulo da seção 1.4; sem `p.fonte` na Modelo; exatamente um `2:certo`; discursiva no molde (✓, `ul.itens`, "(Discursiva: sem letra.)"); letra de pelo menos 22 px (`larga` antes de `compacta`).
- [ ] `aside.resolucao`: dados; passos curtos (até cerca de 35 letras, nenhum acima de 60, sem título); resposta com "**Gabarito X.**"; "Destaque no quadro"; `erros` por alternativa ou por item. Contas conferidas em Python.
- [ ] `aside.notas` em toda tela; na questão, os cliques, os erros comuns e a linha do código (e o critério sugerido na discursiva).
- [ ] Resumo "O essencial" em `.resumo.compacto`, com a "Armadilha" no último cartão.
- [ ] "A seguir" com o `h1` igual ao `titulo` da próxima parte, o "Parte k de N" certo e o emblema dela.

**Conferência**
- [ ] `python3 build.py`, `python3 build.py --sistema ../quarks-gestao/slides` e `python3 scripts/verificar_tudo.py`.
- [ ] Playwright: zona da câmera no último clique de cada tela, vídeo curto de cada animação e uma olhada nas capas.
- [ ] Conferir à mão o que a verificação não olha (seção 1.8), sobretudo o "A seguir" contra a próxima parte.
- [ ] Commit nos dois repositórios; o dono decide quando juntar no `main` e publicar a gestão.

---

## 6. O que preparar antes da primeira parte e ordem de trabalho
1. **Cronograma `pism2/fisica` reescrito**, num commit só, antes de qualquer parte:
   - quantidade de partes pela régua (seção 1.3; lista final no `estudo-edital.md`);
   - nomes da apostila e do banco (seção 8);
   - o campo `questoes` nos capítulos com mais de um bloco (14 blocos no `estudo-questoes.md`);
   - `planejamento/cronograma.html` atualizado junto.
2. **`planejamento/questoes-pism2.md`** (ou uma seção nova, no molde de `questoes-pism1.md`): blocos e sobras.
3. **Pasta `aulas/fisica/pism2/`** e os arquivos de animação com as cópias renomeadas (seção 3.2).
4. **Lote 1 (molde):** uma parte sozinha, conferida pelo dono antes das outras, como fez a Matemática. Sugestão: Densidade e pressão · Parte 1.
5. **Lotes seguintes, na ordem do AE e do edital**, cada capítulo com os seus blocos no commit em que fecha:
   - Fluidos (Stevin, Pascal, Empuxo, Hidrodinâmica, com os blocos);
   - Temperatura e calor;
   - Gases e termodinâmica;
   - Óptica, em dois lotes;
   - Oscilações e ondas.
   Ao fim: cronograma "pronto", registro no cérebro (pendência 517) e publicação da gestão quando o dono autorizar.

---

## 7. Falhas encontradas (não corrigidas: este trabalho é só leitura)
1. **Caminho velho da teoria de Fluidos** no `apostilas/pism2/fisica/plano.md`, linhas 30 e 31 ("5 Estática e hidrostática", `cap05-estatica-e-hidrostatica.md`, 5.3 a 5.7). O arquivo certo é `apostilas/pism1/fisica/cap06-hidrostatica-e-hidrodinamica.md` (6.1 a 6.5). A tabela de status do `apostilas/pism1/fisica/plano.md` (linhas 57 a 64) também aponta o arquivo antigo. No mesmo `plano.md` do PISM II, a tabela "Capítulos e subcapítulos" (linhas 49 a 65) ainda descreve a estrutura de 12/10 (7.2 Cor, 7.7 Visão humana, 8.1 Ondas, 8.2 MHS) e contradiz a decisão de 08/11 escrita no topo do arquivo.
2. **`aulas/fisica/pism1/fundamentos-pism.html`, "A seguir":** o `h1` "Referencial e deslocamento" não é o título de `conceitos-1.html` ("Referencial, trajetória e posição").
3. **`aulas/fisica/pism1/cinematica-pism-3.html`, "A seguir":** diz "Leis de Newton · Parte 1 de 3", mas Leis de Newton tem 4 partes desde a `newton-diagrama` ("Parte 1 de 4"). A Química e a Matemática do PISM I não têm nenhuma divergência desse tipo (conferido por script).
4. **Física do IF, capas diferentes do cabeçalho:** em `circuitos-2.html`, o `h1` é "Série e paralelo" e o `titulo` é "Série, paralelo e a instalação da casa"; em `consumo-energia-1.html`, o `h1` é "Potência e consumo" e o `titulo` é "Potência, kWh e a conta de luz". O `titulo` vai para o catálogo e para a tarja do Estúdio.
5. **Cronograma `pism2/fisica` e AE (`apostilas/ae/pism2/fisica/ordem.md`, 26/10/2026) atrás da apostila de 08/11:**
   - capítulo "Ótica";
   - "Refração da luz" e "Lentes esféricas";
   - Cor antes de Espelhos planos;
   - Instrumentos ópticos dentro de Visão humana;
   - Hidrodinâmica sem Efeito Bernoulli;
   - Estudo dos gases em 1 parte, sem mol nem teoria cinética;
   - Termodinâmica em 2 partes para 12 blocos e 14 exemplos;
   - 40 partes para cerca de 77 pela régua.
   É a pendência 517 do cérebro, ainda aberta.
6. **Zona da câmera (a verificação não confere):**
   - no IF, 12 das 17 partes de Termologia, Óptica e Ondas têm de 1 a 2 telas com uma caixa que passa de y = 720 à esquerda de x = 620 (até y = 760 em `luz-cores-1`, tela 5);
   - numa amostra de 6 partes do PISM I, há casos em `energia-3` (tela 8), `trabalho-1` (telas 10 e 12) e `vetores-1` (telas 2, 4 e 5, até y = 800);
   - parte disso pode ser área vazia da caixa do SVG: confira na imagem;
   - em `ondas-eletromagneticas-2`, tela 6, os pulsos animados são desenhados fora do palco (x até −350).
7. **Grafias misturadas na Física do PISM I:** `\operatorname{sen}` (60 vezes) e `\text{sen}` (69). O `plano.md` pede `\operatorname{sen}`. Os rótulos de discursiva também variam ("· discursiva", "· Discursiva", "· Discursiva" sem número).
8. **CSS da tela de questão repetido em cada parte** (`.larga`, `.itens`, `.itens .fora`, `.figura`, `.compacta`): não está no motor e cada parte leva a sua cópia. Não é erro, mas é risco de divergência; vale levar para `motor/aula.css` numa mudança à parte.

---

## 8. Decisões do dono
- ❌ **Tamanho:** fazer a Física do PISM II pela régua dos slides (cerca de 77 partes, no lugar das 40 do cronograma), para caber a apostila inteira em partes de 20 minutos? Recomendo **sim** (regra do conteúdo completo). O número exato e a lista saem do `estudo-edital.md`.
- ❌ **Nomes e ordem do cronograma:** adotar os da apostila de 08/11 e do banco? Isso significa:
  - capítulo "**Óptica**" (não "Ótica");
  - "Refração" e "Lentes";
  - Cor **depois** de Refração;
  - **Instrumentos ópticos** como subcapítulo próprio;
  - Efeito Bernoulli em Hidrodinâmica;
  - o AE acompanha, fechando a pendência 517.
  Recomendo **sim**, como a Química e a Matemática fizeram.
- ❌ **Ordem de criação:** seguir a ordem do AE, começando por **Fluidos** com Densidade e pressão · Parte 1 como molde (recomendado: é o capítulo que os alunos estudam primeiro e o que mais cai na prova do PISM II), ou começar por Temperatura e calor, que aproveita mais animações do IF?
- ❌ Diga **"pode corrigir"** para eu acertar numa branch as falhas 1 a 4: o caminho da Hidrostática no `plano.md` do PISM II e do PISM I (cérebro), os dois "A seguir" da Física do PISM I e as duas capas do IF.
