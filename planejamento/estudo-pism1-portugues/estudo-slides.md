# Estudo · padrão dos slides de Língua Portuguesa do PISM I (molde, telas, figuras, direitos, cor, reaproveitamento do IF)

Data: 12/12/2026. Só estudo: nenhuma parte criada, nada gravado nos repositórios fora desta pasta, sem commit. As questões (oficiais e Modelo, blocos "Questões do PISM") são do estudo feito ao mesmo tempo por outro agente; aqui só aparece o que muda o molde.

**Fontes:** `aulas/portugues/if/` (39 partes e 9 blocos prontos, o único Português que existe), `aulas/literatura/pism1/` (20 partes e 8 blocos prontos em 12/12/2026; o molde `versificacao-1.html` nasceu do Português do IF), `motor/aula.css`, `build.py`, `scripts/verificar_tudo.py`, `quarks-gestao/fonte/app85.js` (`SL_COR`), o `CLAUDE.md` das aulas e o `estudo-edital.md` desta pasta.

**Scripts (em `scripts/`):**
- `medir.py` (cópia do estudo da Literatura): mede as partes no HTML;
- `leitura_pw.py` (idem): abre as telas de leitura no navegador (Playwright, último clique) e confere câmera, transbordo e letra;
- `letra_pw.py` (novo): procura qualquer texto visível abaixo de 22 px fora das notas e da resolução.

Resultados na pasta de rascunho `/tmp/claude-0/s/624059285805/scratchpad/por/` (`leitura-if.json`, `leitura-lit.json`, `letra-if.json`, `letra-lit.json`; rascunho, some com a sessão). Para refazer: `python3 build.py` e depois `python3 -I planejamento/estudo-pism1-portugues/scripts/leitura_pw.py saida/portugues/if SAIDA.json`.

---

## 1. O padrão medido

| | Português do IF | Literatura do PISM I |
|---|---|---|
| Arquivos | 39 partes + 9 blocos, 11 js | 20 partes + 8 blocos, 10 js |
| Partes com animação de JS | 39 de 39 (sem `@keyframes`, sem SMIL) | 20 de 20 |
| Telas por parte | 12 a 30 (média 19,1; mediana 18) | 15 a 20 (média 18,4) |
| Palavras por tela de conteúdo | média 55 (mediana 53) | média 80 (mediana 82) |
| Telas de leitura por parte | 0 a 6 (média 2,8) | 0 a 7 (média 4,0) |
| Palavras por tela de leitura | 26 a 459 (média 180) | 38 a 342 (média 167) |
| Questões por parte | 3,0 | 3,0 |
| Passos da resolução | média 29 letras; 17 acima de 40 | média 27; nenhum acima de 40 |
| Código do banco nas notas | 156 de 156 (POR-) | 106 de 106 (LIT-) |
| Discursivas (molde ✓ com a), b)) | **0** (o IF não tem discursiva) | 26 |
| Rótulos | "Questão N · IF Sudeste MG AAAA", "Questão N · Modelo IF" (e 3 "Modelo PISM III", em `regencia-e-crase-1`) | "Questão N · Modelo PISM", "Questão N · PISM I AAAA", "PISM I AAAA · Questão N", "· discursiva" |

**Telas de leitura no navegador (Playwright):**
- IF: 158 telas e 160 caixas; Literatura: 125 telas e 127 caixas;
- nas duas, nenhuma caixa na zona da câmera, nenhuma transborda, nenhuma passa de y = 1020;
- letra mínima do texto da caixa: 22 px nas duas (a correção de 12/12/2026 subiu as 7 caixas do IF que tinham 18,5 a 19,5 px);
- caixas com 350 palavras ou mais: 4 no IF, todas em duas colunas a 22 px.

**Texto abaixo de 22 px em qualquer lugar da tela (`letra_pw.py`):**
- Literatura do PISM I: **nenhum**;
- Português do IF: **940 textos em 48 arquivos**, todos auxiliares:
  - números de linha (`.num`, `.ln`, `.n`): 15 a 18 px;
  - linha da fonte (`.fonte`): 18 px;
  - glossário (`.vocab`): 19 px;
  - nomes de obra em itálico e "(Texto elaborado pelo Quarks.)": 18 a 21 px.

  O bloco do molde do IF ainda tem `.fonte` a 18 px e `.vocab` a 19 px; o da Literatura já subiu os dois para 22 px (falha 1).

**O que isso diz para o PISM I:**
- O texto-base do Português do PISM I é o maior das três provas de Linguagens: média de 496 palavras (IF 406, Literatura do PISM I 338).
- 29% das oficiais são discursivas (24 de 84), e o molde do IF não tem discursiva.
- 29% trazem figura: charge, tirinha, cartaz, infográfico.

## 2. O molde para o Português do PISM I

**Base:** o bloco de estilo da Literatura do PISM I (`aulas/literatura/pism1/versificacao-1.html`), que é o do Português do IF com as melhorias:
- `.fonte` e `.vocab` a 22 px e `overflow-wrap: anywhere`;
- `.verso` com recuo deslocado;
- `.texto-base.prosa`;
- `.painel-questao .itens` para a discursiva;
- `.cartoes` e `.tab-lit`.

Sai só o que é da Literatura: a pílula escura e o marca-texto creme. O Português fica com a pílula na cor da disciplina e o marca-texto rosa do IF, porque o rosa não se confunde com o vermelho de "errado" como o da Literatura (veja a seção 5).

**A primeira parte guarda o molde** num comentário "ESTE ARQUIVO É O MOLDE…", como a Literatura faz. Falta um `MOLDE.md` durável nesta pasta: hoje a Literatura aponta para "MOLDE-LITERATURA", que não existe (falha 3).

**Telas (régua: 16 a 20; cerca de 20 minutos):**

| Tipo de tela | Como montar | Letra |
|---|---|---|
| Conteúdo (definição, regra, exemplo analisado) | `.pt-texto`, `.pt-lista`, `caixa-fundamental`, marca-texto `data-marca`; 50 a 60 palavras por tela, como o IF | 29 a 34 px |
| Exemplo com resolução (os exemplos da apostila e do Portal) | o exemplo na esquerda até y = 720 ou à direita de x = 620, de cima a baixo; um clique por linha | 27 a 31 px |
| Leitura de texto curto (até cerca de 180 palavras) | `.texto-base` em `left:540px; right:0; top:40px`, uma coluna; à esquerda, acima de y = 720, uma pergunta-guia | 27 a 30 px |
| Leitura de 180 a 350 palavras | `.texto-base.duas` (ou `.prosa` em duas colunas) | 22 a 25 px |
| Texto acima de ~350 palavras (é o caso médio da prova) | **duas telas de leitura** "(1 de 2)" e "(2 de 2)", cortadas em fim de parágrafo | 22 a 25 px |
| Texto com figura (charge, tirinha, cartaz, infográfico) | a figura numa tela própria à direita de x = 620; na questão, `.trecho` com a fala ou o dado-chave | legenda ≥ 22 px |
| Linhas numeradas (só quando a questão cita "linha N": 5 vezes nas oficiais) | coluna `.ln` | **22 px** (no IF ficaram 15 a 18 px) |
| Questão | `.conteudo.larga`, painel de x = 900 a 1840, área de resolução de 780 px em L | enunciado ≥ 22 px |
| Discursiva | molde da Literatura do PISM I (`versificacao-1.html`, m004; `elementos-da-narrativa-1.html`): `ul.itens` com a), b), linha-resposta `data-em="2:certo"` com ✓, "(Discursiva: sem letra.)", critério nas notas | ≥ 22 px |

Mais regras:
- **Nenhum texto visível abaixo de 22 px**, nem a fonte, nem o glossário, nem o número de linha. Conferir cada parte com `leitura_pw.py` e `letra_pw.py`.
- Modo sala (tecla S) aumenta 4%: deixar 30 px de folga no pé da caixa.
- Passos da resolução de no máximo 40 letras (pista, recurso, efeito), com o nome do erro nas alternativas: extrapolação, redução, contradição, troca de foco, leitura ao pé da letra.
- **Palavra "aula":** a apostila usa 6 vezes nos exemplos ("faltou à aula", "sala de aula", "as aulas continuam começando cedo") e o Portal 19. Reescrever nos slides ("faltou ontem", "sala"). A verificação perdoa a palavra só no enunciado de questão oficial. Em tela de leitura separada ela falha, e as provas de 2016 (10 vezes), 2021 (4) e 2026 (2) têm "aula" no texto. 4 lotes Modelo PISM I também têm a palavra (Funções da linguagem, Gêneros textuais, Pontuação, Variação linguística). Saídas: escolher outra questão, pôr o texto na própria tela da questão, ou o dono autorizar a verificação a ignorar `.texto-base` com fonte de prova. A regra é a mesma da Literatura (estudo da Literatura, seção 4.5).

## 3. O que reaproveitar do Português do IF

As partes do IF servem de base de **teoria, tela e figura**. As **questões têm de ser trocadas todas**: o IF usa oficiais e Modelo IF, e o PISM usa Modelo PISM I e oficiais do PISM. Os rótulos mudam para "Modelo PISM" e "PISM I AAAA", e entra a discursiva, que o IF não tem.

Em todo caso, o arquivo novo vai para `aulas/portugues/pism1/`, com o cabeçalho `"curso": "PISM I"`. O IF fica como está, sem nenhuma questão LIT- (regra de 12/12/2026). O Português do PISM também não deve usar LIT-: a Literatura tem slides próprios, e questão não se repete.

**Animações:** a cor é a mesma (Português, rosa), então os js do IF servem sem trocar o `COR`. O `build.py` lê o script **na pasta da parte** (`caminho.parent / s`). Por isso o js tem de ser **copiado** para `aulas/portugues/pism1/`, com o cabeçalho trocado de "Português do IF" para "Português do PISM I". Animação nova leva prefixo próprio (proposta: `p1-`), para não confundir com os do IF.

| Parte proposta (PISM I) | Parte do IF de mesmo assunto | Veredito |
|---|---|---|
| Gêneros textuais 1 e 2 | `generos-textuais-1` (gênero e finalidade; notícia, reportagem, artigo) e `-2` (anúncio, charge, tirinha, crônica e poema) | **adaptar**: a estrutura serve; tirar o artigo de opinião (Módulo II) e pôr a comparação de duas notícias (hab. 15) e "Como ler uma charge" |
| Gêneros textuais 3 | `texto-imagem-e-dados` (gráficos, tabelas, infográficos; `cs-agua`, `cs-graficos`) | **adaptar** a parte do infográfico e do dado |
| Gêneros textuais 4 | nenhuma (crônica e poema estão em `generos-textuais-2`) | **refazer**: slam, manifesto, postagem e meme são novos |
| Tipologia textual 1 e 2 | `tipos-textuais` (narração, descrição; exposição, argumentação, injunção) | **adaptar** e completar com relato, perfil, biodata, currículo e a injunção do PISM (8 oficiais) |
| Coesão e coerência 1 | `coesao-e-coerencia-1` (referencial; pronomes que retomam; `cs-retoma`) | **adaptar** |
| Coesão e coerência 2 | `coesao-e-coerencia-2` (sequencial e coerência), `conectivos-e-relacoes-logicas` | **adaptar só a coerência**; a coesão sequencial e a tabela de conectivos são do Módulo II (ficam para o PISM II) |
| Inferências e implícitos 1 e 2 | `leitura-e-interpretacao-1` e `-2` (explícito, implícito, pressupostos e subentendidos; `lt-marca`, `lt-tres`) | **adaptar**; é o molde do Português |
| Inferências e implícitos 3 | `ironia-e-humor` (`fg-chuva`, `fg-marca`) | **adaptar** |
| Inferências e implícitos 4 | `leitura-e-interpretacao-1` (`lt-cartaz`), `texto-imagem-e-dados` (`cs-celulares`) | **adaptar** e completar com legenda, tirinha passo a passo e dois textos |
| Figuras de linguagem 1 e 2 | `figuras-de-linguagem-1` e `-2` (`fg-tira`, `fg-gradacao`, `fg-espaco`; o "É" de Camões e o "v" de Cruz e Sousa) | **adaptar**: são os mesmos tópicos e os mesmos trechos; tirar "Recursos visuais" se não estiver na apostila do PISM I |
| Variação linguística 1 e 2 | `variacao-linguistica-1` e `-2` (`vl-fruta`, `vl-tempo`), `norma-padrao` (`vl-pronome`) | **adaptar**. Atenção: `norma-padrao` tem 27 telas e `variacao-linguistica-2` só 14 |
| Funções da linguagem | `funcoes-da-linguagem` (`gn-funcoes`) | **adaptar quase igual**: mesmos três blocos |
| Argumentação | `tese-e-argumentacao` (tese, tipos, fato e opinião) | **adaptar** e pôr a força do argumento (hab. 11) |
| Pronomes 1 e 2 | só pedaços: `classes-gramaticais-e-sentido-1` (pronome no texto) e `coesao-e-coerencia-1` | **refazer** (este, esse, aquele; relativos; tratamento) |
| Semântica 1 e 2 | `escolha-e-ordem-das-palavras-1` (denotação, conotação, sinonímia, polissemia, ambiguidade) e `sentido-e-formacao-das-palavras-1` (`pw-troca`) | **adaptar**; hiponímia e hiperonímia são novas |
| Estilística 1 e 2 | só a tela de `elementos-da-narrativa` com `pc-troca` (a fala passada para o indireto); essa parte é de narrativa e não serve inteira | **refazer**, com `pc-troca` e a animação `lpdiscurso` do Portal (o direto vira indireto, com o que muda) como figura |
| Redação 1 e 2 | nenhuma | **refazer** |
| (versão B) Acentuação gráfica 1 e 2 | `acentuacao-grafica-1` e `-2` (`ac-tonica`, `ac-divide`, `ac-acordo`) | **adaptar**: mesmos tópicos. Atenção: `acentuacao-grafica-2` tem só 12 telas |
| (B) Ortografia 1 e 2 | `ortografia` (`nm-familia`) | **adaptar** |
| (B) Crase | `regencia-e-crase-2` (`rg-crase`) | **adaptar** |
| (B) Hífen; Fonologia 1 e 2 | nenhuma | **refazer** |

**Não reaproveitar no PISM I:**
- `estrutura-do-poema` e `elementos-da-narrativa`: no PISM esses assuntos são da Literatura, que já tem Versificação e Elementos da narrativa;
- `intertextualidade`: hab. 23, Módulo II;
- `periodo-composto-1` e `-2`, `pontuacao-1` e `-2`, `concordancia-1` e `-2`, `regencia-e-crase-1`, `classes-gramaticais-e-sentido-2`, `sentido-e-formacao-das-palavras-2` (formação de palavras): Módulo II, ou fora de todo módulo. Servem ao PISM II se o dono mantiver a gramática lá.

**Conta:**
- versão A: 19 das 26 partes adaptam uma parte do IF (Tipologia 1 e Inferências 4 só em parte) e 7 são refeitas (Gêneros 4, Pronomes 1 e 2, Estilística 1 e 2, Redação 1 e 2);
- versão B: mais 5 adaptadas e 3 refeitas.

## 4. Figuras animadas com sentido, parte a parte

Regra de 01/11/2026: a figura se move **mostrando o conteúdo**. Em Português, o movimento é a própria operação de leitura:
- a palavra que acende (pista);
- a seta da retomada;
- a troca de uma palavra;
- a frase que muda de lugar;
- o dado que cresce;
- a legenda que muda o sentido da foto.

Vale para todas as figuras:
- uma figura de conteúdo por parte, além do marca-texto;
- só a tela aberta se move;
- ciclos de 4 a 7 s, e o quadro final fica parado;
- `prefers-reduced-motion` mostra o quadro final;
- nada abaixo de y = 720 à esquerda de x = 620;
- vídeo curto no Playwright antes de entregar.

Ficam proibidos:
- enfeite (livro que folheia, pena que escreve);
- foto, charge ou tirinha publicada redesenhada (seção 6).

| Parte | Figura (o que se move e o que mostra) | Base |
|---|---|---|
| Gêneros 1 | `gn-contexto` (a mesma frase em dois suportes muda de sentido); nova `p1-manchete`: duas manchetes do mesmo fato, "de novo" e "obra prometida há três anos" acendem e o foco desliza da chuva para o poder público | IF + nova |
| Gêneros 2 | nova `p1-charge`: à esquerda a manchete do fato da semana, à direita um desenho esquemático **autoral**; a seta liga o detalhe do desenho ao fato (sem o fato, a seta não tem onde chegar e a crítica some) | nova |
| Gêneros 3 | `cs-graficos` / `lt-grafico` (as barras crescem com título, unidade e fonte); nova `p1-dado`: a conclusão que o gráfico não sustenta aparece e se risca, e fica só o que o dado mostra | IF + nova |
| Gêneros 4 | marca-texto no poema autoral "Cartão-postal" do Portal (o "me pediram" que se repete e a virada "Agora eu peço"); nova `p1-meme`: imagem conhecida + texto novo = sentido novo (os dois quadros se juntam) | nova |
| Tipologia 1 | nova `p1-sequencias`: um texto sobre a ponte (exemplo da apostila) em que cada trecho ganha a cor da sequência (narrar, descrever, expor, argumentar, orientar); "uma pessoa, três textos" (perfil, biodata, currículo) com o "eu" virando "ela" e depois frases nominais | nova |
| Tipologia 2 | nova `p1-injuncao`: os passos de uma instrução se ordenam e o imperativo, o infinitivo e o "você deve" acendem; uma régua da força (ordem, conselho, convite) para "o imperativo nem sempre manda" | nova |
| Coesão 1 | `cs-retoma` e a animação `lpcoesao` do Portal (a cadeia de retomada: Marina ← Ela, a dona; um cachorro ← O animal, o, o vira-lata) | IF + Portal |
| Coesão 2 | nova `p1-progressao`: em cada frase o dado (lilás) puxa o novo (rosa), uma escada que sobe; a contradição aparente se desfaz quando o contexto entra | nova |
| Inferências 1 | `lt-marca`; nova `p1-pista`: pista do texto + conhecimento de mundo convergem na inferência, e a alternativa que extrapola sai da moldura do texto | IF + nova |
| Inferências 2 | nova `p1-negacao`: "Bia voltou a treinar" vira "Bia não voltou a treinar", e o pressuposto ("treinava antes") continua aceso; a ideia principal abre como guarda-chuva sobre as secundárias | nova |
| Inferências 3 | `fg-chuva` (a tempestade e o "dia lindo": o dito contra o contexto) e uma linha de expectativa que sobe e quebra (o humor) | IF |
| Inferências 4 | `lt-cartaz`; nova `p1-legenda`: a mesma foto esquemática com duas legendas, e a legenda escolhe o sentido (especificação × contradição) | IF + nova |
| Figuras 1 | `fg-tira` (o "como" sai e a comparação vira metáfora); nova `p1-metonimia`: setas de ligação real (parte → todo, continente → conteúdo, lugar → instituição) | IF + nova |
| Figuras 2 | `fg-gradacao`, `fg-marca` (o "É" de Camões, o "v" de Cruz e Sousa), `fg-espaco` | IF |
| Variação 1 | `vl-fruta` (a fruta com três nomes), `vl-tempo` (de "vossa mercê" a "cê") | IF |
| Variação 2 | `vl-pronome` (o "me" que sai do começo da frase: a norma × o uso, hab. 9); régua de adequação | IF |
| Funções | `gn-funcoes` (os seis elementos e a função que acende) | IF |
| Argumentação | nova `p1-balanca`: a tese num prato e os argumentos no outro; o dado concreto pesa mais que a generalização (força do argumento) | nova |
| Pronomes 1 | nova `p1-este-esse`: este, esse e aquele no espaço (perto de quem fala, de quem ouve, longe) e no texto (o que vem × o que já foi) | nova |
| Pronomes 2 | nova `p1-relativo`: o relativo como ponte que retoma o antecedente e liga duas frases; régua do tratamento (você → senhor → Vossa Senhoria → Vossa Excelência) com o verbo sempre na 3ª pessoa | nova |
| Semântica 1 | `pw-troca` (o teste da troca no contexto); "pedra" literal que vira figurada | IF |
| Semântica 2 | nova `p1-arvore`: hiperônimo e hipônimos como árvore que cresce (ser vivo > animal > cão > vira-lata); a ambiguidade como duas ligações possíveis que se alternam devagar | nova |
| Estilística 1 | `pc-troca` e `lpdiscurso` (o direto vira indireto: eu → ela, estou → estava, daqui → dali, hoje → naquele dia) | IF + Portal |
| Estilística 2 | nova `p1-vozes`: a voz do narrador e a da personagem em duas cores que se misturam na mesma frase (indireto livre) | nova |
| Redação 1 | nova `p1-hierarquia`: tema, ideia principal, secundárias e detalhes em níveis; os detalhes caem para fora | nova |
| Redação 2 | nova `p1-resumo`: apagamento, generalização ("maçã, banana e uva" → "frutas") e construção; o texto encolhe | nova |
| (B) Acentuação 1 e 2 | `ac-tonica`, `ac-divide`, `ac-acordo` | IF |
| (B) Ortografia 1 e 2 | `nm-familia` (a letra que se mantém na família) | IF |
| (B) Hífen | nova `p1-hifen`: prefixo + palavra (letras iguais se separam, diferentes se juntam, r e s dobram) | nova |
| (B) Crase | `rg-crase` (a + a = à; o teste do masculino) | IF |
| (B) Fonologia 1 e 2 | nova `p1-fonema` ("hoje": 4 letras, 3 fonemas; o dígrafo que vira um som); `ac-divide` | nova + IF |

## 5. Cor da disciplina

- `motor/aula.css`: `[data-disc="portugues"] { --d: #E8408A; --d-forte: #CC2A72; --d-escura: #4A0F2B; --d-clara: #FFE8F1; }`, igual à gestão (`SL_COR.portugues = ['#E8408A', '#FFE8F1', '#CC2A72']`). Nada a acrescentar: o Português do PISM usa a mesma cor do IF.
- Contraste (WCAG):

  | Combinação | Contraste | Avaliação |
  |---|--:|---|
  | branco sobre `--d` (selo da capa, pílula de resposta) | 3,80 | só passa em texto grande; o selo tem 22 px em negrito, então passa |
  | branco sobre `--d-forte` | 5,07 | |
  | `--d-forte` sobre `--d-clara` (selo) | 4,36 | |
  | `--d-forte` sobre o lilás (olho) | 4,44 | |
  | carvão sobre `--d-clara` | 12,2 | |

- O rosa fica longe do vermelho de "errado" (`--erro` #C2384F): contraste de 1,39 e matiz diferente (na Literatura era 1,06). Por isso a pílula e o marca-texto ficam no rosa, como no IF.

## 6. Direitos autorais

Não é parecer jurídico; é a regra que o cérebro já usa (apostila, Portal, slides da Literatura).

**Teoria (conteúdo e exemplos):**
- textos autorais do Quarks, como a apostila e o Portal fazem;
- trechos de domínio público, com autor e obra: Camões, Gonçalves Dias, Pessoa, Cruz e Sousa, Machado, Lima Barreto, Lobato;
- nada de letra de canção, crônica, tirinha ou charge publicada.

O `plano.md` diz que os 4 trechos literários da apostila foram conferidos "de memória": conferir numa edição (Wikisource) antes de copiar.

**Questão oficial:**
- o texto como a prova trouxe, copiado **por script** do arquivo do banco, nunca redigitado;
- vai só na tela de leitura e na tela daquela questão, com a fonte;
- os slides só abrem com login de professor.

É o que o Português do IF (Brecht, Duvivier, Verissimo, Carrasco) e a Literatura já fazem.

**Figura de questão oficial:** charge, tirinha, cartaz e foto, como a do Jean Galvão na *Folha*, em 2026.

Proposta:
- a imagem da prova, do arquivo do banco (`apostilas/questoes/oficiais/pism1/AAAA/figuras/`), embutida em `data:` só na tela daquela questão, com a linha de fonte;
- há precedente: `aulas/literatura/pism2/modernismo-pism-2.html` e `-4.html` já fazem isso.

O IF fez diferente numa questão: em `recursos-questoes-if.html` (POR-0342), redesenhou em SVG uma charge publicada (`cg-tapete`). Redesenhar obra protegida também é reproduzir; melhor a imagem da prova, ou só a descrição.

**Questão Modelo:** só as do banco, que já seguem a regra (texto do Quarks, domínio público ou citação curta).

**Decisão do dono (2):** imagem da prova na tela da questão oficial.

## 7. Build e verificação (o que preparar)

1. Pasta `aulas/portugues/pism1/`; cabeçalho `{"disciplina": "portugues", "curso": "PISM I", "assunto": "<t do subcapítulo>", "parte": "Parte k de N", "titulo": "…", "scripts": ["animacoes-….js"]}`. Na parte única, o `assunto` é o capítulo e o `titulo` é o subcapítulo.
2. A cor já está no motor e na gestão: nada a fazer.
3. Trocar o `pism1/portugues` do `cronograma.json` pela versão escolhida (`cronograma-proposta.json`) e refazer o `cronograma.html`. O `t` da parte tem de ser igual ao `assunto` da capa (o `lugar_no_plano` procura assim). Os blocos entram como campo `questoes` de cada capítulo, que vem do estudo das questões.
4. Depois de cada lote: `python3 build.py`, `python3 build.py --sistema ../quarks-gestao/slides`, `python3 scripts/verificar_tudo.py`, e commit nos dois repositórios. A parte aparece na aba Slides quando a gestão for publicada (sobe o `APP_VERSAO`).
5. **A verificação não confere** estes pontos (conferência à mão e com Playwright):
   - letra mínima de 22 px fora do texto-base (fonte, glossário, número de linha);
   - código POR- nas notas;
   - rótulo;
   - tamanho dos passos;
   - zona da câmera;
   - texto protegido fora da tela da questão oficial;
   - SMIL.

## 8. Ordem de criação proposta (depois das decisões)

0. **Preparação, num commit:**
   - `cronograma.json` e `cronograma.html`;
   - `MOLDE.md` nesta pasta, com o bloco de estilo do Português do PISM;
   - a seção de Português em `planejamento/questoes-pism1.md` (blocos e sobras, do estudo das questões).
1. **Molde: Inferências e implícitos, Parte 1 de 4.**
   - Por que esta: é o assunto que mais cai, estreia a tela de leitura de texto longo em duas telas, o método da questão e a discursiva, e adapta `leitura-e-interpretacao-1` do IF.
   - Conferir com o dono antes de seguir.
2. **Segundo molde: Gêneros textuais, Parte 2 de 4.** Põe à prova a regra da figura de prova (charge oficial na tela da questão) e a `p1-charge`.
3. **Lote Leitura e interpretação:**
   - Gêneros 1, 3 e 4;
   - Tipologia 1 e 2;
   - Coesão 1 e 2;
   - Inferências 2 a 4;
   - Figuras 1 e 2;
   - Variação 1 e 2;
   - Funções;
   - Argumentação;
   - depois os blocos do capítulo.
4. **Lote Morfologia, Semântica e estilística, Produção de texto:**
   - Pronomes 1 e 2;
   - Semântica 1 e 2;
   - Estilística 1 e 2;
   - Redação 1 e 2;
   - blocos.
5. **Só na versão B:** Fonologia e ortografia (8 partes), com Modelo IF e lotes novos de Hífen e Fonologia.
6. **No fim:** cronograma "pronto", registro no cérebro e publicação da gestão quando o dono autorizar.

## 9. Falhas encontradas (anotadas, não corrigidas)

1. **Molde do Português do IF com letra abaixo de 22 px:**
   - o que há: `.fonte` a 18 px e `.vocab` a 19 px no bloco de estilo de todas as 48 partes; números de linha a 15–18 px; "(Texto elaborado pelo Quarks.)" e nomes de obra a 18–21 px; ao todo, 940 textos em 48 arquivos (`letra_pw.py`);
   - correção: trocar no bloco de estilo do IF `.fonte` e `.vocab` para 22 px (como na Literatura) e as colunas `.ln`, `.num` e `.n` para 22 px; refazer as telas que transbordarem. Se o dono preferir manter o texto auxiliar menor, registrar a exceção no `CLAUDE.md` das aulas.
2. **Português do IF fora da régua de telas:**
   - partes longas: `classes-gramaticais-e-sentido-1` e `-2` (29 e 30 telas), `norma-padrao` (27), `elementos-da-narrativa` (25), `periodo-composto-1` e `-2` (24 e 23);
   - parte curta: `acentuacao-grafica-2` (12);
   - já é "ponto para rever" no `pendencias.md` (item de 09/12/2026);
   - correção: dividir as longas em duas partes, ou passar exemplos para as notas; completar a curta.
3. **`aulas/literatura/pism1/versificacao-1.html`:** o comentário "Fonte" aponta para "planejamento/estudo-pism1-literatura (MOLDE-LITERATURA)", que não existe (a pasta só tem PLANO, estudo-edital, estudo-questoes, estudo-slides e scripts). Correção: criar o `MOLDE.md` ou corrigir a referência.
4. **Os slides da Literatura do PISM I citam partes do Português por nomes que não vão existir:**
   - "Textos jornalísticos e publicitários", em `literatura-e-sociedade-2`;
   - "Informações explícitas e implícitas", em `prosa-contemporanea-2`;
   - "Discurso do outro", em `literaturas-africanas-1`.

   Correção: "Gêneros textuais", "Inferências e implícitos" e "Estilística" (mesma falha 3 do `estudo-edital.md`).
5. **`recursos-questoes-if.html` (POR-0342):** a charge publicada foi redesenhada em SVG (`cg-tapete`). Correção: imagem da prova só na tela da questão, ou descrição em palavras (decisão do dono 2).
6. **Verificação × texto oficial com a palavra "aula" em tela de leitura separada:** vai falhar com as provas de 2016, 2021 e 2026. Correção: decidir uma das saídas da seção 2 antes do primeiro bloco.

## 10. Decisões do dono (deste arquivo)

1. **Molde:** o da Literatura do PISM I com a cor e o marca-texto do Português (rosa), e nenhum texto abaixo de 22 px. Recomendo sim.
2. **Figura de questão oficial** (charge, tirinha, cartaz): a imagem da prova só na tela da questão, como na Literatura do PISM II. Recomendo sim.
3. **Primeira parte (molde):** Inferências e implícitos, Parte 1 de 4. Recomendo sim.
4. **Texto oficial com "aula" em tela de leitura:** ajustar a verificação para aceitar `.texto-base` com fonte de prova, ou pôr o texto na tela da questão. Recomendo o ajuste, para manter a tela de leitura.
5. **Corrigir as falhas 1 a 5** numa branch ("pode corrigir").

## Resumo (8 linhas)

1. O Português do PISM I não tem nenhuma parte; o padrão vem do Português do IF (tela de leitura antes da questão, marca-texto, uma figura por parte) e da Literatura do PISM I (letra mínima de 22 px em tudo, discursiva, rótulos do PISM).
2. A prova do PISM I tem o texto-base mais longo (496 palavras): duas telas de leitura acima de ~350 palavras, sempre a 22–25 px.
3. Do IF, 19 das 26 partes da versão A podem ser adaptadas (teoria, telas e animações; mesma cor); as questões são todas trocadas; 7 partes são refeitas.
4. Figuras com sentido para todas as 34 partes possíveis: na versão A, 13 das 26 reaproveitam animações do IF ou do Portal (`lpcoesao`, `lpdiscurso`), e na B mais 7; as outras são novas, com prefixo `p1-`.
5. Cor: o rosa #E8408A, já no motor e na gestão; não se confunde com o vermelho de "errado".
6. Direitos: teoria só com texto do Quarks ou domínio público; texto e figura da prova só na tela da questão oficial, copiados do banco.
7. Falhas: letra de 15 a 21 px no texto auxiliar do IF (940 textos), partes do IF fora da régua, molde da Literatura apontando para arquivo inexistente, nomes do Português citados errado na Literatura, charge publicada redesenhada no IF, "aula" em texto oficial.
8. Começo proposto: Inferências e implícitos, Parte 1 de 4, como molde.
