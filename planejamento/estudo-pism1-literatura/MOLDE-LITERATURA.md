# Molde da Literatura do PISM I (12/12/2026)

Arquivo-molde: `aulas/literatura/pism1/versificacao-1.html` (20 telas). Outros exemplos prontos: `versificacao-2.html`, `generos-literarios-1.html` (texto de 400 palavras em duas telas de leitura; discursivas oficiais) e `generos-literarios-2.html`. Animações: `aulas/literatura/pism1/animacoes-versificacao.js`.
Gerado e conferido no Playwright (nada na câmera, nada cortado, letra mínima 22 px).

## 1. Cabeçalho e capa
- `{"disciplina": "literatura", "curso": "PISM I", "assunto": "<t do subcapítulo>", "parte": "Parte k de N", "titulo": "...", "scripts": [...]}`.
- Capa: `<span class="selo">Literatura · PISM I</span>`, `<p class="aula">Versificação · Parte 1 de 2</p>`, `h1` = título da parte, `.sub` curta. Emblema SVG que signifique algo (no molde: as 7 sílabas de "Sem luz, sem ar, sem razão" com a tônica em amarelo). Nada de retrato, capa de livro ou pintura.
- "A seguir": `<p class="aula">A seguir · <Subcapítulo> · Parte k de N</p>` e o `h1` igual ao título da próxima parte do cronograma.
- Comentário "Fonte" no topo: blocos da apostila e do Portal usados; o que foi trocado por não ser do Módulo I; cada questão com lote, m00k, código LIT- e gabarito; direitos de cada texto; animações.

## 2. Bloco de estilo (copie igual, do `<style>` do molde)
É o molde do Português do IF com estas mudanças:
- `.citacao` com `box-sizing: border-box` (senão passa da largura dada) e `.citacao .verso { display:block }`.
- `.texto-base .fonte`, `.vocab`, `.pt-fonte`, `.painel-questao .fonte` e `.painel-questao .vocab` a **22 px** (o Português usava 18 a 19); `.fonte` com `overflow-wrap: anywhere`.
- `.texto-base .verso` com recuo deslocado (`padding-left: 1.2em; text-indent: -1.2em`): verso que quebrar continua recuado.
- `.painel-questao .trecho .verso { display:block }` (trecho de questão em versos).
- **Pílula escura:** `.pilula-resposta { background: var(--d-escura) }` (#4D0F17). O vermelho #D62839 fica só no selo, no olho e na borda da `.citacao`.
- **Marca-texto creme** estático: `<span class="mt">` (fundo #FFEBA0, risco âmbar #C99A00 embaixo). Animado: `li-marca` (abaixo).
- Prosa na tela de leitura: `.texto-base.prosa` com `<p>` (margem de 12 px entre parágrafos).
- Extras: `.cartoes` (grade 2 colunas de cartões brancos, 29 px), `.tab-lit` (tabela 29 px, cabeçalho `--d-clara`), `.sil` (sílabas com a tônica em `<b>`).

## 3. Tamanhos
- Título `.titulo` do motor (76 px); texto corrido `.pt-texto` 30 a 34 px; `.caixa .texto` 28 a 31 px; listas `.pt-lista` 30 px; `.citacao` 34 a 38 px.
- Tela de questão `.conteudo.larga`: enunciado 23 a 27 px, alternativas 24 px (motor), `.trecho` 24 px, `.vocab` 22 px. Nunca menos de 22 px.
- Zona da câmera: dentro de `.conteudo`, tudo que descer abaixo de `top: 600px` fica com `left ≥ 540px` (no molde, uso `left:560px`).

## 4. Tela de leitura (antes da questão de texto longo)
- `data-nome="Questão N · texto"`; olho "Questão N · PISM I 2019 · leia a canção" (ou "· Modelo PISM · leia o poema").
- `.texto-base` em `left:540px` (ou 620) `right:0; top:60px` (com top 20-40 ela cobre o olho). Poema curto: uma coluna a 30-34 px. Canção/poema longo: `.texto-base.duas` a 25 px (até ~30 versos curtos cabem). Prosa até ~350 palavras: `.duas` a 22-25 px; mais que isso, duas telas "(1 de 2)".
- À esquerda, acima de y = 720 (`left:0; width:470-520px; top:60-70px`): pergunta-guia curta a 28 px.
- `.intro` (contexto da prova) e `.fonte` (referência como a prova trouxe) dentro da caixa. Texto de autor protegido só aqui e na tela da questão oficial; nas telas de teoria, só citação curta (até 5 versos) ou descrição.
- Na questão (`.larga`), o `.trecho` repete só os versos-chave.

## 5. Questões
- Rótulos: "Questão N · Modelo PISM", "Questão N · PISM I 2019", discursiva "Questão N · Modelo PISM · discursiva".
- Objetiva: `data-em="2:apaga"` nas erradas e `data-em="2:certo"` na certa; pílula `data-em="1:some"`.
- Discursiva (molde da Química): `ul.itens` com a), b) e uma `ol.alternativas` com um só `<li data-passo="2" data-em="2:certo"><b>✓</b><span>resposta resumida</span></li>`; na resolução, "(Discursiva: sem letra.)" e o critério do banco nas notas.
- `aside.resolucao`: `.dados` ("Pede: ..."), `ol.passos` (pista → recurso → efeito, até ~32 letras, nunca acima de 40), `.resposta` com "Gabarito X.", `.atencao` "Destaque no quadro", `ul.erros` (nome do erro de leitura quando couber: contradição, extrapolação, redução, troca de foco, leitura ao pé da letra).
- Notas: cliques, gabarito, critério (discursiva) e "Modelo PISM I, lote ..., m00k. No banco: código LIT-xxxx." / "Oficial PISM I 2019, dia 2, q02. No banco: código LIT-0065."

## 6. Animações (JS, `window.QuarksAnimacoes`, prefixo `li-`)
- Fábrica `laco(nome, monta, desenha)`: `monta` devolve o estado com `fim` (duração); roda uma vez e para no quadro final; `prefers-reduced-motion` mostra o quadro final; `zera` volta ao quadro final montado.
- Cores no topo do arquivo (`COR`): vinho #4D0F17 para a sílaba tônica e destaques fortes; creme #FFEBA0 + âmbar #C99A00 para marca-texto e setas; letras de rima `RIMA` sem vermelho (A roxo, B teal, C âmbar escuro, D verde, E vinho).
- Disponíveis em `animacoes-versificacao.js` (liste o arquivo em "scripts" para reusar; para algo novo, crie `animacoes-<assunto>.js` com nomes `li-<coisa>` que ninguém usou):
  - `li-marca`: dentro de um `div data-anima="li-marca"`, os `span data-marca="1"`, `"2"`... acendem em creme, em ordem; depois os `data-surge` (com `style="opacity:0"`) aparecem.
  - `li-escansao`: `data-s="E|a|bro|as|..."` (sílabas da gramática), `data-j="0,2,10"` (índices que se juntam com a seguinte), `data-t` (índice da última tônica), `data-metro`, `data-fs`.
  - `li-ritmo`: `data-s` (sílabas poéticas já juntas), `data-f="6,10"` (posições fortes), `data-t`, `data-rot`.
  - `li-cavalga`: `data-v1`, `data-v2`, `data-c` (onde a frase começa no fim do 1º verso), `data-c2`.
  - `li-rimas`: versos com `data-rima="A"` e a palavra final em `span data-fim`.
  - `li-esquemas` (AABB, ABAB, ABBA com arcos), `li-soneto` (`data-esq="ABAB BABA CDC EDE"`).
- Em `animacoes-generos.js`: `li-quebra` (o aviso que vira poema), `li-interface` (lírico, narrativo e dramático em círculos; a interface acende), `li-cena` (HTML: `data-de="k"` acende em creme, aparecem `data-seta="k"` e `data-para="k"`, depois `data-surge`; serve a qualquer "isto vira aquilo": contada × encenada, discurso indireto × direto).
- Linha desenhada com `stroke-dasharray`: esconda (`opacity 0`) enquanto o traço é zero, senão a ponta redonda aparece como um ponto solto.
- Segunda figura na mesma tela: `data-passo="2" data-anima-passo="2"` (aparece e roda no clique 2).
- `role="img"` e `aria-label` descrevendo o quadro final.
