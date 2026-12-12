# Estudo · Edital × apostila × Teoria do Portal × cronograma · Língua Portuguesa do PISM I

Feito em 12/12/2026, só leitura. Nada foi gravado no cérebro, no sistema, no `cronograma.json` nem nas partes; não houve commit. Pedido do dono: "Faça a mesma análise para o português do PISM 1" (a mesma feita hoje para a Literatura do PISM I). As questões oficiais e Modelo são de outro estudo (feito ao mesmo tempo); aqui elas só aparecem como peso de cada assunto. Molde de formato: `planejamento/estudo-pism1-literatura/`.

**Regra do dono desta conversa (12/12/2026, dita para a Literatura):** "Insira somente aquilo que está no edital mais recente. O que já foi PISM 1 e hoje é outro PISM, coloque no outro PISM. Se não está em nenhum edital, não coloque em lugar nenhum."
**Decisão antiga e contrária (12/10/2026, `apostilas/pism1/portugues/plano.md` e `pendencias.md` item 606):** incluir a gramática normativa fora do programa, como "revisão gramatical": Fonologia e ortografia no PISM I; Concordância, Regência e Colocação pronominal no PISM II. **Este estudo não decide o conflito** (seção 6 mostra as opções).

**Fontes lidas**
- Edital: `quarks-cerebro/apostilas/programas/portugues-pism.txt` (COPESE, 05/2025, págs. 83 a 99): Módulo I (habilidades 1 a 19), Módulo II (20 a 34) e Módulo III (35 a 44, e retoma 1 a 9 e 20 a 24). Não há lista de tópicos de gramática em nenhum módulo.
- Apostila do curso: `apostilas/pism1/portugues/cap01`, `cap02`, `cap03`, `cap06`, `cap07` e `plano.md`; os planos `apostilas/pism2/portugues/plano.md` e `apostilas/pism3/portugues/plano.md`.
- Teoria do Portal: `apostilas/pism1/portugues/portal/lp01` a `lp14` (`portal.md`), `CRONOGRAMA.md`, `ACHADOS.md`, `CORRECOES-APOSTILA.md`, `scripts/ITENS.md`; a trilha em `quarks-gestao/editais.json` › `pism1` › `Língua Portuguesa` (14 itens, `pism1-lp-01` a `-14`). Para comparar, os títulos do Portal do PISM II (`apostilas/pism2/portugues/portal/`).
- Acompanhamento (AE): `apostilas/ae/pism1/` só tem Física, Matemática e Química. **Não há AE de Português**: a ordem segue a apostila do curso (regra do `CLAUDE.md` das aulas).
- Provas: `apostilas/raio-x-provas.md` (seção "PISM I · Língua Portuguesa", gerada em 09/12/2026) e a lista dos lotes Modelo em `apostilas/questoes/modelos/pism1/portugues/`.
- Slides: `quarks-aulas/planejamento/cronograma.json` › `pism1/portugues` (21 partes, nenhuma criada: não existe `aulas/portugues/pism1/`), `build.py` (`lugar_no_plano`), `decisoes/registro.md` (12/12/2026, Literatura do PISM só com o edital).
- Medidas por script (nesta pasta): `scripts/medir_apostila.py` (apostila e Portal, bloco a bloco) e `scripts/cronograma_proposta.py` (partes propostas, medidas com os blocos reais, e o `cronograma-proposta.json`).

---

## 1. O edital do Módulo I, habilidade por habilidade

O programa de Língua Portuguesa é organizado **por habilidades de leitura e produção**, em campos de atuação (todos os campos; vida pessoal; vida pública; jornalístico-midiático; estudo e pesquisa; artístico-literário). Não cita acentuação, ortografia, hífen, crase, fonologia, concordância, regência, colocação, pontuação nem classes de palavras. É cumulativo: o Módulo III retoma as habilidades 1 a 9 e 20 a 24.

"Citada" = vezes que o descritor aparece nas 84 oficiais do PISM I (2016 a 2027; uma questão pode citar mais de um). "Atual" = parte do `cronograma.json` de hoje. "Proposta" = parte da versão A (seção 5).

| Hab. | O que pede (resumo) | Citada | Apostila (subcap. › bloco) | Teoria do Portal | Atual | Proposta | Situação |
|---|---|--:|---|---|---|---|---|
| 1 | Objetivo comunicativo dos gêneros (funcional e discursivo) | 14 | 1.1 › Gênero textual e objetivo comunicativo; 1.7 Funções da linguagem | lp01 | Gêneros 1; Funções | Gêneros 1; Funções | ok |
| 2 | Coesão lexical e referencial | 10 | 1.3 › Coesão referencial, Retomada…; 3.3 Pronomes; 6.1 (sinonímia, hiperonímia) | lp03 (com "Como achar o referente", "Artigo e preposição na retomada") | Coesão (1 parte); Pronomes 1 e 2 | Coesão 1; Pronomes 1 e 2; Semântica 1 e 2 | ok, curta na apostila |
| 3 | Tema, tese e argumentos | 4 | 1.9 › Tema, tese e argumentos | lp05 | Argumentação | Argumentação | ok |
| 4 | Inserção do discurso do outro, direto ou indireto (tempo verbal, referenciação) | 5 | 6.2 Estilística (direto, indireto, indireto livre, tabela de transposição) | lp06 (verbos de elocução, aspas, tempos verbais) | Estilística (1 parte) | Estilística 1 e 2 | **parcial**: sem verbos de elocução, aspas e tempos verbais na apostila |
| 5 | Localizar o explícito e inferir o implícito | **36** (o mais citado) | 1.4 › Explícito e implícito; Pressupostos e subentendidos; Ideia principal e secundária | lp02 (método da questão, pistas, tema e título) | Inferências (**1 parte com 5 tópicos e 979 palavras**) | Inferências 1 a 3 | **parcial**: o assunto que mais cai tem 1 parte |
| 6 | Texto e condições de produção (leitor, objetivo, papel do autor, época) | 5 | 1.1 › Gênero textual… (condições de produção, suporte) | lp01 › Condições de produção | Gêneros 1 | Gêneros 1 | ok |
| 7 | Relações entre as partes, composição e estilo do gênero, coerência, progressão, relações lógico-discursivas | **24** (2º) | 1.3 › Progressão textual e coerência (202 palavras); 1.2 Tipologia | lp04 (contradição aparente, composição do gênero, conectivos, pontuação) | Coesão (dentro da mesma parte) | Coesão 2; Tipologia 1 e 2 | **parcial**: 1 bloco curto para o 2º descritor mais citado |
| 8 | Signos verbais e visuais (complementaridade, especificação) | 14 | 1.4 › Relação entre texto e imagem (1 bloco) | lp07 (7 blocos) | dentro de Inferências | Inferências 4 | **parcial** |
| 9 | Gramática tradicional × gramáticas de uso; variação; por que a escola ensina a norma | 8 | 1.6 › Norma-padrão e gramáticas de uso; A língua varia; Preconceito | lp08 (com "Por que a escola ensina a norma") | Variação (1 parte) | Variação 1 e 2 | ok, curta na apostila |
| 10 | Relatos de vivência; recursos formais ou informais (relato pessoal, comentário, perfil, biodata, currículo web) | 0 (nunca cobrada) | só 1.6 › Registro formal e informal; 1.2 › Narração | lp09 › Relato pessoal e comentário; Perfil, biodata e currículo | **nenhuma** | Tipologia 1 | **sem parte e sem texto na apostila** |
| 11 | Força e eficácia dos argumentos | 0 (nunca cobrada) | 1.9 › Tipos de argumento (só os tipos) | lp05 › A força do argumento | **nenhuma** (só os tipos) | Argumentação | **parcial** |
| 12 | Endossar, esclarecer ou contrapor pontos de vista (referenciação, paráfrase, discurso direto e indireto) | 3 | 6.2 (direto e indireto) | lp06 › Paráfrase e referenciação | só o discurso direto e indireto | Estilística 2 | **parcial**: paráfrase sem texto na apostila |
| 13 | Práticas não institucionalizadas: manifestações artísticas, intervenções urbanas, culturas juvenis (charge, meme, letra de música, slam, manifesto, postagem) | 7 | 1.1 › Charge, tirinha e meme | lp13 (charge, meme e postagem, slam, rap, grafite e manifesto) | Gêneros 2 (só charge, tirinha e meme) | Gêneros 2 e 4 | **parcial**: slam, manifesto, postagem sem texto na apostila |
| 14 | Objetivo dos textos jornalístico-midiáticos e recursos multissemióticos | 5 | 1.1 › Notícia e reportagem; Anúncio publicitário | lp10, lp07 | Gêneros 1 | Gêneros 1 e 2; Inferências 4 | ok |
| 15 | Recorte e escolhas na notícia; comparar relatos de fontes diferentes | 2 | 1.1 › Notícia e reportagem (as duas manchetes) | lp10 › Duas notícias do mesmo fato | Gêneros 1 | Gêneros 1 | ok |
| 16 | Contexto de produção e circulação de textos de estudo e pesquisa | 4 | 1.1 › Divulgação científica, verbete e infográfico (1 bloco) | lp11 (como ler um infográfico; o que o dado não permite concluir) | dentro de Gêneros 2 | Gêneros 3 | **parcial** |
| 17 | Procedimentos de pesquisa: selecionar, comparar e hierarquizar informações, sínteses, esquemas | 10 | 7.1 Redação (Selecionar e hierarquizar; Resumo) | lp14 (comparar fontes; como responder às discursivas) | Redação (1 parte, 912 palavras) | Redação 1 e 2; Gêneros 3 | ok, parte atual pesada |
| 18 | Efeitos de sentido de figuras de linguagem e recursos expressivos | 11 | 1.5 Figuras de linguagem (6 blocos); 6.1 Semântica (conotação, polissemia) | lp12 | Figuras (**1 parte com 6 tópicos e 953 palavras**); Semântica 1 e 2 | Figuras 1 e 2; Semântica 1 e 2 | ok, parte atual pesada |
| 19 | Apreciar esteticamente manifestações artísticas e culturais (contexto de produção e recepção) | 1 | 1.1 › Crônica, conto e poema | lp01 › A crônica; Conto e poema | Gêneros 2 | Gêneros 4 | ok |

**Raio-x por subcapítulo (84 oficiais, 2016 a 2027; 60 objetivas e 24 discursivas, 29%):** Inferências e implícitos 28 (33%), Tipologia textual 8 (todas de injunção), Figuras de linguagem 7, Gêneros textuais 6, Variação linguística 6, Verbos 6, Coesão e coerência 4, Estilística 3, Redação 3, Argumentação 2, Classes de palavras 2, Funções da linguagem 2, Intertextualidade 2, Pontuação 2, Estrutura e formação de palavras 1, Pronomes 1, Semântica 1. **Nenhuma** de Acentuação, Ortografia, Hífen, Crase ou Fonologia em 12 anos. Texto-base médio de **496 palavras** (o maior das três provas de Linguagens: Literatura do PISM I 338, Português do IF 406); 29% das questões trazem figura (charge, tirinha, cartaz, infográfico).

---

## 2. O que está na apostila ou no cronograma e o Módulo I não pede

### 2.1 Na apostila e no cronograma
| Subcapítulo | Palavras / blocos | Onde o edital põe | Oficiais PISM I | Situação |
|---|---|---|--:|---|
| **2.1 Acentuação gráfica** | 1 359 / 4 | **nenhum módulo** | 0 | revisão gramatical (dono, 12/10/2026); sem Modelo PISM I (há 15 Modelo IF) |
| **2.2 Ortografia** | 835 / 4 (21 linhas de tabela) | **nenhum módulo** | 0 | idem; 10 Modelo IF |
| **2.3 Hífen** | 635 / 2 | **nenhum módulo** | 0 | idem; **nenhuma Modelo em curso nenhum** |
| **2.4 Crase** | 809 / 3 | **nenhum módulo** | 0 | idem; 10 Modelo IF |
| **2.5 Fonologia** | 1 002 / 4 | **nenhum módulo** | 0 | idem; **nenhuma Modelo em curso nenhum** |
| 1.7 Funções da linguagem | 496 / 3 | **não nomeada**; serve à hab. 1 ("aspecto funcional") e 6 | 2 (2016, 2024) | o próprio plano diz "a conferir"; a Literatura do PISM I já remete a ela ("A função poética está em Funções da linguagem, na Língua Portuguesa") |
| 1.2 Tipologia textual | 666 / 4 | não nomeada; serve às hab. 7 (construção composicional), 10 (relato) e 3 | 8 (todas de injunção) | fica: é o 2º subcapítulo que mais cai |
| 3.3 Pronomes | 1 068 / 4 | não nomeado; serve às hab. 2 (retomada) e 10 (tratamento e registro) | 1 (+ as de coesão) | fica, ensinado como recurso de coesão e de registro (o Portal pôs os pronomes dentro de lp03 e lp09) |
| 6.1 Semântica | 1 346 / 4 | não nomeada; serve às hab. 18 (conotação, polissemia) e 2 (sinonímia, hiperonímia) | 1 (2027) | fica; **não há lote Modelo PISM I de Semântica** (há do PISM II e do IF) |
| 1.9 › Tipos de argumento | 199 | hab. 11 (Módulo I); a classificação dos "procedimentos argumentativos" é da hab. 36 (Módulo III) | — | fica leve no PISM I; a classificação completa é do PISM III ("Procedimentos argumentativos" já está em `pism3/portugues`) |
| 1.6 › A língua varia (dimensões regional, social, histórica, situacional) | 209 | hab. 9 (Módulo I) e, em detalhe, hab. 24 (Módulo II) | — | fica; os "níveis" da variação já estão no PISM II |

Somados, os 5 subcapítulos da gramática normativa são **4 640 palavras e 17 blocos, 30% da apostila**, sem nenhuma oficial do PISM I nem Modelo PISM I.

### 2.2 Na Teoria do Portal do PISM I, mas de outro módulo (pela regra de 12/12/2026)
Estes blocos do Portal **não entram nos slides do PISM I** da proposta (o PISM II já tem a mesma teoria no próprio Portal):
| Bloco do Portal (PISM I) | Onde o edital põe | Já existe no Portal do PISM II |
|---|---|---|
| lp13 › Citação, alusão, epígrafe e plágio; Paródia e paráfrase (como intertextualidade) | Módulo II, hab. 23 (a paráfrase como reformulação é da hab. 12 e entra) | "Intertextualidade", "Paródia e paráfrase", "Citação" |
| lp04 › A vírgula que organiza o sentido; Ponto e vírgula e dois-pontos | **nenhum módulo** nomeia pontuação (só a Literatura, LIT.05, no poema); aspas e dois-pontos que introduzem fala servem à hab. 4 | "Uso da vírgula", "Ponto e vírgula e dois-pontos" |
| lp04 › Trocar e escolher o conectivo (a tabela das relações) | Módulo II, hab. 22 (a hab. 7 do Módulo I só pede as "relações lógico-discursivas" para a coerência) | "Conectivos e relações lógicas", "Um conectivo, vários sentidos" |
| lp06 › Modos, locuções e formas nominais | Módulo II, hab. 21 (modalização: tempo e modo verbais) | "Tempos e modos", "Locuções verbais" |
| lp08 › Palavras novas e formação | Módulo II, hab. 24 (variação lexical) e `pism2` 3.5 | "Estrutura e formação" (apostila do PISM II) |
| lp05 › Estratégias de persuasão | Módulo III (hab. 36, 37, 39) | (`pism3/portugues`) |
| lp14 › Fichamento, resenha e abstract (a resenha); Reescrita, relato e comentário (a reescrita) | resenha: Módulo II, hab. 25; reescrita: Módulo III (7.1) | "Resenha" (apostila do PISM II) |

**Fronteira:** "Tempos verbais e seus efeitos" (lp06, 90 palavras) entra na Estilística 2 só como "marcadores de tempo verbal" do discurso do outro (hab. 4: presente → pretérito na transposição). O efeito expressivo dos tempos (presente histórico, futuro do pretérito de distanciamento) é modalização, hab. 21 do Módulo II; o `estudo-questoes.md` desta pasta põe a oficial do presente histórico entre as de fora. Se o dono preferir o corte estrito, esse tópico sai e a Estilística 2 fica com 605 palavras.

As oficiais do PISM I desses assuntos (Verbos 6, Pontuação 2, Intertextualidade 2, Classes de palavras 2, Formação de palavras 1) são do estudo das questões: ficam nos blocos como questões de leitura, ou com a etiqueta de outro módulo, como foi feito na Literatura.

### 2.3 Sobreposição com a Literatura do PISM I (mesmo horário, mesmo professor)
- **Figuras de linguagem** (LP 1.5, hab. 18 × Lit 1.3, LIT.07): a Literatura já diz nas partes prontas "O nome de cada figura já foi visto em Figuras de linguagem, no Português; aqui o foco é o efeito no poema". O Português ensina os nomes e o efeito em todo gênero; o poema fica com a Literatura.
- **Crônica, conto e poema** (LP 1.1 × Lit "Gêneros literários 2: conto e crônica"): no Português, só como gênero e objetivo comunicativo (hab. 19).
- **Slam e rap** (LP hab. 13 × Lit "Versificação 2: Cordel, repente, rap e slam"): no Português, a prática social e a reflexão proposta; a forma do verso fica com a Literatura.
- **Paródia e paráfrase**: a Literatura do PISM I já tem "Citação, paródia e paráfrase" (descritor comum LIT.03). O Português do PISM I não repete (é a hab. 23, Módulo II).

---

## 3. O que o edital pede e não tem parte no cronograma atual
1. **Hab. 10** (relato pessoal, comentário, perfil, biodata, currículo web): nenhuma parte, nenhum bloco na apostila. Portal lp09.
2. **Hab. 11** (força e eficácia dos argumentos): só os tipos de argumento. Portal lp05 › A força do argumento.
3. **Hab. 12** (paráfrase e referenciação para endossar ou contrapor): só o discurso direto e indireto. Portal lp06.
4. **Hab. 13** (slam, manifesto, intervenção urbana, postagem, letra de música): só charge, tirinha e meme. Portal lp13.
5. **Hab. 16 e 17** (como ler infográfico e dado; o que o dado não permite concluir): um bloco dentro da 2ª parte de Gêneros, junto com anúncio, charge, crônica e poema. Portal lp11. LP17 caiu 10 vezes.
6. **Hab. 8 e 14** (texto e imagem: complementar, especificar, contradizer; legenda; tirinha): um bloco no fim da única parte de Inferências. Portal lp07. LP8 caiu 14 vezes, 3 delas em 2027.
7. **Hab. 7** (composição do gênero, contradição aparente): um bloco de 202 palavras na única parte de Coesão. Portal lp04. É o 2º descritor mais citado (24).
8. **Hab. 4** (verbos de elocução, aspas, tempos verbais no discurso do outro): Estilística tem 1 parte só com o direto, o indireto e o indireto livre. Portal lp06.
9. **Discursivas** (29% da prova, nenhuma habilidade própria): o Portal lp14 tem "Como responder às discursivas"; o cronograma não tem lugar para o método.

## 4. O que a apostila não traz e precisa vir da Teoria do Portal
Todos os blocos abaixo estão revisados pelo dono (13/11/2026, "revisados e corrigidos"). Na proposta, entram nas partes marcadas com "P" (seção 5); o resto vem da apostila.

| Parte proposta | Bloco do Portal (teoria sem as caixas de exemplo) | Por quê |
|---|---|---|
| Gêneros 1 | lp10 › Duas notícias do mesmo fato (113) | hab. 15: a comparação de fontes que o edital nomeia |
| Gêneros 2 | lp13 › Como ler uma charge (346) | hab. 13: a apostila só define a charge |
| Gêneros 3 | lp11 › Como ler um infográfico (292); O que o dado não permite concluir (231) | hab. 16 e 17 |
| Gêneros 4 | lp13 › Slam, rap, grafite e manifesto (381); Meme e postagem nas redes (151) | hab. 13 |
| Tipologia 1 | lp09 › Relato pessoal e comentário (190); Perfil, biodata e currículo (tabela) | hab. 10 |
| Tipologia 2 | lp09 › O imperativo nem sempre manda (88); A organização do texto injuntivo (116) | as 8 oficiais de injunção |
| Coesão 1 | lp03 › Como achar o referente (181); Artigo e preposição na retomada (206) | hab. 2: o método e as retomadas que as oficiais cobram |
| Coesão 2 | lp04 › Contradição aparente (159); Composição do gênero (127); Conectivos e relações de sentido (169, só como pista de coerência) | hab. 7 |
| Inferências 1 | lp02 › Como resolver uma questão (228); Inferir com as pistas do texto (343) | hab. 5, o método de leitura de questão |
| Inferências 2 | lp02 › Tema, título e dois textos (207) | hab. 5 |
| Inferências 3 | lp02 › Intenção do autor (179); Ironia e humor (326) | hab. 5 e 13 (a apostila tem 166 palavras) |
| Inferências 4 | lp07 › Legenda, título e capa (163); Tirinha passo a passo (120); Comparar dois textos (139) | hab. 8 e 14 |
| Variação 1 | lp08 › Gíria, jargão e fala de grupo (154); A língua muda no tempo (189) | hab. 9 |
| Variação 2 | lp08 › Por que a escola ensina a norma (195) | hab. 9, a 2ª metade dela |
| Funções | lp01 › A função conativa na prova (167) | as 2 oficiais são de função conativa |
| Argumentação | lp05 › A força do argumento (186) | hab. 11 |
| Estilística 1 | lp06 › Verbos de elocução (159); Aspas, travessão e parênteses (127) | hab. 4 |
| Estilística 2 | lp06 › Tempos verbais e seus efeitos (90); Paráfrase e referenciação (231) | hab. 4 e 12 |
| Redação 1 | lp14 › Comparar fontes (148) | hab. 17 |
| Redação 2 | lp14 › Como responder às discursivas (120) | 29% da prova é discursiva |

**Fonte desse texto, decisão do dono (5):** na Literatura do PISM I o dono mandou **escrever antes na apostila** a partir do Portal (12/12/2026: "Entrou na apostila do PISM I… a partir da Teoria do Portal revisada"); na Literatura do PISM II os slides foram **completados direto pelo Portal**, com a nota no comentário "Fonte". As duas servem; a primeira deixa a apostila igual aos slides.

---

## 5. Contagem e divisão em partes

**Régua:** a do Português do IF pronto (23 496 palavras de apostila em 39 partes, cerca de **600 palavras por parte**, 18 a 19 telas, 3 questões, telas de leitura antes da questão). Nenhuma parte acima de ~850 palavras (tabelas contam à parte), corte entre blocos, na ordem da apostila. Português não tem AE: a ordem é a da apostila (1 Leitura e interpretação, 3 Morfologia, 6 Semântica e estilística, 7 Produção de texto; a gramática normativa, se ficar, por último, como na coluna "Ordem" do `plano.md`: revisão gramatical = 5).

**Medida da apostila (script):** 15 249 palavras, 58 blocos "Teoria:", 20 exemplos, nenhuma figura, 127 linhas de tabela. Sem a gramática normativa: 10 609 palavras e 41 blocos. **Teoria do Portal:** 14 itens, 120 blocos, 49 353 palavras (26 447 sem as caixas de exemplo), 107 exemplos.

### 5.1 O cronograma atual (21 partes) medido
| Parte atual | Palavras | Problema |
|---|--:|---|
| Inferências e implícitos (parte única, 5 tópicos) | 979 | acima da régua; é 33% da prova (28 oficiais) e o descritor mais citado; o texto e imagem (hab. 8, 14 citações) fica no fim |
| Figuras de linguagem (parte única, 6 tópicos) | 953 | acima da régua; 6 blocos e 3 trechos numa parte |
| Fonologia (parte única, 4 tópicos) | 1 002 | acima da régua |
| Redação (parte única) | 912 | acima da régua |
| Ortografia (parte única, 4 tópicos) | 835 + 21 linhas de tabela | no limite, com 3 tabelas |
| Crase (parte única) | 809 + 8 linhas de tabela | no limite |
| Estilística (parte única) | 768 + 14 linhas de tabela | sem verbos de elocução, aspas e tempos verbais (hab. 4) |
| Gêneros textuais 1 e 2 | 781 / 645 | a parte 2 junta charge, divulgação científica, crônica, conto e poema (hab. 13, 16, 17 e 19 numa parte) |
| as outras 12 | 496 a 777 | ok na régua |

Peso atual: **6 das 21 partes (29%) são de gramática normativa, que tem 0 oficiais**; Inferências e implícitos, com 33% da prova, tem 1 parte (5%).

### 5.2 Proposta (medida com os blocos reais; detalhe por bloco em `scripts/cronograma_proposta.py`)
"A" = bloco da apostila; "P" = bloco da Teoria do Portal (teoria sem as caixas de exemplo).

**Capítulo 1 · Leitura e interpretação (18 partes)**
1. `generos-textuais` · Gêneros textuais · 1 de 4: Gênero textual e objetivo comunicativo; Notícia e reportagem; Duas notícias do mesmo fato (P) · 659
2. 2 de 4: Anúncio publicitário; Charge, tirinha e meme; Como ler uma charge (P) · 764
3. 3 de 4: Divulgação científica, verbete e infográfico; Como ler um infográfico (P); O que o dado não permite concluir (P) · 731 + tabela
4. 4 de 4: Crônica, conto e poema; Slam, rap, grafite e manifesto (P); Meme e postagem nas redes (P) · 786
5. `tipologia-textual` · Tipologia textual · 1 de 2: Tipo textual e gênero textual; Narração e descrição; Relato pessoal e comentário (P); Perfil, biodata e currículo (P, tabela) · 544 + tabela
6. 2 de 2: Exposição e argumentação; Injunção; O imperativo nem sempre manda (P); A organização do texto injuntivo (P) · 539 + tabela
7. `coesao-e-coerencia` · Coesão e coerência · 1 de 2: Coesão referencial; Como achar o referente (P); Retomada por pronomes e sinônimos; Artigo e preposição na retomada (P) · 835 (no limite)
8. 2 de 2: Progressão textual e coerência; Contradição aparente (P); Composição do gênero (P); Conectivos e relações de sentido (P, só como pista de coerência) · 657
9. `inferencias-e-implicitos` · Inferências e implícitos · 1 de 4: Explícito e implícito; Como resolver uma questão (P); Inferir com as pistas do texto (P) · 794
10. 2 de 4: Pressupostos e subentendidos; Ideia principal e secundária; Tema, título e dois textos (P) · 567
11. 3 de 4: Intenção do autor; Ironia e humor (A "Intenção do autor, ironia e humor" + P) · cerca de 550 sem repetir
12. 4 de 4: Relação entre texto e imagem; Legenda, título e capa (P); Tirinha passo a passo (P); Comparar dois textos (P) · 652 + tabela
13. `figuras-de-linguagem` · Figuras de linguagem · 1 de 2: Metáfora e comparação; Metonímia; Hipérbole, eufemismo e personificação · 492
14. 2 de 2: Antítese, paradoxo e ironia; Figuras de som; Figuras de construção · 461
15. `variacao-linguistica` · Variação linguística · 1 de 2: A língua varia; Gíria, jargão e fala de grupo (P); A língua muda no tempo (P); Registro formal e informal · 740
16. 2 de 2: Norma-padrão e gramáticas de uso; Por que a escola ensina a norma (P); Preconceito linguístico · 575 + tabela
17. `funcoes-da-linguagem` · Funções da linguagem · parte única: Os elementos da comunicação; Referencial, emotiva e conativa; Fática, metalinguística e poética; A função conativa na prova (P) · 663 + tabela
18. `argumentacao` · Argumentação · parte única: Tema, tese e argumentos; Fato e opinião; Tipos de argumento; A força do argumento (P) · 754 + tabela

**Capítulo 3 · Morfologia (2 partes)**
19. `pronomes` · Pronomes · 1 de 2: Pronomes pessoais; Possessivos e demonstrativos · 549 + tabela
20. 2 de 2: Pronomes relativos; Pronomes de tratamento · 519 + tabela

**Capítulo 6 · Semântica e estilística (4 partes)**
21. `semantica` · Semântica · 1 de 2: Denotação e conotação; Sinonímia e antonímia · 634
22. 2 de 2: Hiponímia e hiperonímia; Polissemia e ambiguidade · 712
23. `estilistica` · Estilística · 1 de 2: Discurso direto e indireto; Verbos de elocução (P); Aspas, travessão e parênteses (P) · 680 + tabela
24. 2 de 2: Discurso indireto livre; Tempos verbais e seus efeitos (P); Paráfrase e referenciação (P) · 695 + tabela

**Capítulo 7 · Produção de texto (2 partes)**
25. `redacao` · Redação · 1 de 2: Selecionar e hierarquizar informações; Comparar fontes (P) · 564 + tabela
26. 2 de 2: Resumo; Como responder às discursivas (P) · 616 + tabela

**Versão A (sem a gramática normativa): 26 partes, cerca de 8 h 40.**

**Capítulo 2 · Fonologia e ortografia, só na versão B (8 partes, por último)**
27. `acentuacao-grafica` · Acentuação gráfica · 1 de 2: Sílaba tônica, oxítonas e proparoxítonas; Paroxítonas · 627 + tabela
28. 2 de 2: Ditongos abertos e hiatos; Acento diferencial e o Novo Acordo · 732 + tabela
29. `ortografia` · Ortografia · 1 de 2: S, Z, SS, Ç e X; G e J · 390 + tabela
30. 2 de 2: Porquês, mal e mau; Parônimos e homônimos · 445 + tabela
31. `hifen` · Hífen · parte única: Prefixos; Palavras compostas · 635 + tabela
32. `crase` · Crase · parte única: Crase e casos obrigatórios; Casos proibidos; Casos facultativos · 809 + tabela (no limite)
33. `fonologia` · Fonologia · 1 de 2: Fonema e letra; Encontros vocálicos · 347 + tabela
34. 2 de 2: Encontros consonantais e dígrafos; Divisão silábica e tonicidade · 655

**Versão B (com a gramática normativa): 34 partes, cerca de 11 h 20.** Variante B-mín: Ortografia e Fonologia em uma parte cada, como hoje (32 partes; as duas ficam acima da régua).

### 5.3 Comparação com as 21 partes de hoje
| Subcapítulo | Oficiais PISM I | Atual | A | B |
|---|--:|--:|--:|--:|
| Gêneros textuais | 6 (+ LP13, 14, 16, 17) | 2 | 4 | 4 |
| Tipologia textual | 8 | 1 | 2 | 2 |
| Coesão e coerência | 4 (+ LP7 24) | 1 | 2 | 2 |
| Inferências e implícitos | 28 | 1 | 4 | 4 |
| Figuras de linguagem | 7 | 1 | 2 | 2 |
| Variação linguística | 6 | 1 | 2 | 2 |
| Funções da linguagem | 2 | 1 | 1 | 1 |
| Argumentação | 2 | 1 | 1 | 1 |
| Pronomes | 1 | 2 | 2 | 2 |
| Semântica | 1 | 2 | 2 | 2 |
| Estilística | 3 | 1 | 2 | 2 |
| Redação | 3 | 1 | 2 | 2 |
| Acentuação, Ortografia, Hífen, Crase, Fonologia | **0** | 6 | 0 | 8 |
| **Total** | | **21** | **26** | **34** |

O formato de cada versão (chave `pism1/portugues`, igual ao de hoje: `n`, `t`, `partes` com `sub`, `t`, `top`, `st`) está em `cronograma-proposta.json`, com as chaves `"sem-gramatica-normativa"` e `"com-gramatica-normativa"`. O `t` é o nome do subcapítulo e o `sub` é o slug, como o `lugar_no_plano` do `build.py` pede. Os blocos "Questões do PISM" (campo `questoes` de cada capítulo) saem do estudo das questões.

**Tempo:** com os blocos, o Português fica entre ~13 h (A) e ~16 h (B), contando cerca de 4 a 5 h de blocos (texto-base longo). A Literatura do PISM I tem 20 partes e 8 blocos (cerca de 11 h). A Teia do PISM I 2027 dá **31 aulas** de 1 h para Português e Literatura juntos (D16, `roteiros/teia-de-estudos.md`); os slides também servem de vídeo gravado, então não precisam caber todos nas aulas ao vivo.

---

## 6. O conflito da gramática normativa (decisão do dono)

| | **A1 · Edital estrito em tudo** (regra de 12/12, como a Literatura) | **A2 · Fora dos slides, fica na apostila** | **B · Mantém a decisão de 12/10/2026** |
|---|---|---|---|
| Slides do PISM I | 26 partes (~8 h 40) | 26 partes (~8 h 40) | 34 partes (~11 h 20); B-mín 32 |
| Apostila do PISM I | capítulo 2 sai (17 blocos, 4 640 palavras, 30% da apostila): arquivo `cap02-…-retirado.md` e blocos marcados como retirados no sistema (reversível), como o Trovadorismo da Literatura | capítulo 2 fica como "revisão gramatical", fora dos slides | capítulo 2 fica e vira 8 partes |
| Questões | nada a fazer | nada a fazer | **não há Modelo PISM I** de nenhum dos 5 assuntos; Acentuação, Ortografia e Crase usariam Modelo IF (15, 10 e 10, com nota "lote próximo"); **Hífen e Fonologia não têm Modelo em curso nenhum** (precisariam de lote novo); nenhuma oficial PISM para os blocos |
| Reaproveitamento | — | — | as partes do IF de Acentuação gráfica (2), Ortografia e Regência e crase 2 servem de base (seção 3 do `estudo-slides.md`) |
| Quem quiser revisar a norma | usa as partes do IF que já existem (Acentuação gráfica 1 e 2, Ortografia, Pontuação 1 e 2, Concordância 1 e 2, Regência e crase 1 e 2), abertas na mesma aba Slides | igual a A1 | tem as partes próprias |
| Efeito no PISM II | pela mesma regra, saem também Concordância, Regência e Colocação pronominal (`pism2/portugues`: Concordância 2, Regência 1 e Colocação pronominal 1, as 4 partes da revisão gramatical; e Pontuação 1 fica em dúvida, porque não é nomeada em nenhum módulo) | idem, só nos slides | o PISM II fica como está |
| Efeito no Portal e na trilha | blocos do Portal do PISM I de outro módulo (seção 2.2) saem do Portal, como na Literatura | não mexe no Portal | não mexe |

O dono decide uma das três. Este estudo recomenda só o que não depende disso: a versão A como base das partes de leitura (as 26 partes são iguais nas três opções).

---

## 7. Falhas encontradas (anotadas, não corrigidas)
1. **`cronograma.json` › `pism1/portugues` desequilibrado**: Inferências e implícitos (33% da prova) em 1 parte de 979 palavras; Figuras (953), Fonologia (1 002) e Redação (912) acima da régua; hab. 8, 10, 11, 12, 13, 16 e 17 sem tópico; 6 partes de gramática sem nenhuma questão PISM. **Correção:** trocar pela versão escolhida em `cronograma-proposta.json` (e refazer o `cronograma.html`).
2. **`apostilas/pism1/portugues/plano.md` desatualizado**: "Atualizado em 12/10/2026"; "Plano não aprovado pelo dono"; "Questões do banco consultadas: nenhuma" (hoje 84 oficiais e 215 Modelo PISM I); não cita a Teoria do Portal (13/11/2026), as 18 correções aplicadas na apostila (`CORRECOES-APOSTILA.md`) nem a revisão do dono; 1.7 ainda "a conferir"; os "Pontos conferidos" dizem que os trechos de Camões, Gonçalves Dias, Pessoa e Cruz e Sousa foram conferidos "de memória". **Correção:** atualizar o plano com data, o Portal, as correções e a decisão sobre a gramática (seção 6); conferir os 4 trechos numa edição (Wikisource) antes de copiá-los para os slides.
3. **Os slides prontos da Literatura do PISM I citam partes do Português pelo nome do item do Portal**, que não será o nome das partes do Português: "Textos jornalísticos e publicitários" (`literatura-e-sociedade-2.html`), "Informações explícitas e implícitas" (`prosa-contemporanea-2.html`), "Discurso do outro" (`literaturas-africanas-1.html`). **Correção:** citar pelo subcapítulo dos slides ("Gêneros textuais", "Inferências e implícitos", "Estilística"). E "Funções da linguagem, na Língua Portuguesa" (`generos-literarios-1.html`) depende de a parte de Funções existir (seção 2.1).
4. **Teoria do Portal do PISM I com teoria de outros módulos** (seção 2.2: intertextualidade, pontuação, tabela de conectivos, modos e locuções verbais, formação de palavras, estratégias de persuasão, resenha, reescrita), que o Portal do PISM II e o do PISM III já trazem. Não é erro de conteúdo; é choque com a regra de 12/12/2026 se ela valer para o Português. **Correção (se o dono estender a regra):** retirar esses blocos do Portal do PISM I, como foi feito na Literatura (chaves no arquivo de retirados, reversível).
5. **Gramática normativa sem questão nenhuma do PISM**: 0 oficiais em 12 anos e nenhum lote Modelo PISM I; Hífen e Fonologia sem Modelo em nenhum curso. Se ficar (opção B), faltam lotes.
6. **Semântica sem lote Modelo PISM I** (o subcapítulo tem 2 partes no cronograma). **Correção:** usar o lote do PISM II ou do IF com nota, ou criar um lote PISM I.
7. **`apostilas/pism1/portugues/portal/CRONOGRAMA.md`** (seção 1) fala em 77 oficiais de Língua Portuguesa (2016 a 2026); com a prova de 2027 já no banco, são 84. Datado, não errado: acrescentar a linha de 2027 se o arquivo voltar a ser usado.

## 8. Decisões do dono
1. **Gramática normativa no PISM I:** A1, A2 ou B (seção 6). Vale também para Concordância, Regência, Colocação e Pontuação no PISM II.
2. **Número de partes de leitura:** 26 (recomendado; as mesmas nas três opções).
3. **Funções da linguagem** (não nomeada no edital, 2 oficiais, a Literatura remete a ela): manter a parte (recomendado) ou juntar a Gêneros textuais.
4. **Blocos do Portal de outros módulos** (seção 2.2): fora dos slides do PISM I (recomendado); retirar também do Portal só se o dono estender a regra.
5. **Fonte do texto que a apostila não tem** (seção 4): escrever antes na apostila a partir do Portal, como na Literatura do PISM I (recomendado), ou completar os slides direto pelo Portal, como na Literatura do PISM II.

## Resumo (10 linhas)
1. O edital do Módulo I tem 19 habilidades de leitura e produção e não cita nenhum tópico de gramática normativa.
2. Prova 2016 a 2027: 84 oficiais (29% discursivas), texto-base médio de 496 palavras; Inferências e implícitos 28 (33%); nenhuma de acentuação, ortografia, hífen, crase ou fonologia.
3. Apostila: 15 249 palavras e 58 blocos; 30% dela (4 640 palavras, 17 blocos) é a gramática normativa, fora de todos os módulos.
4. Cronograma atual: 21 partes, 6 de gramática; Inferências em 1 parte de 979 palavras; hab. 8, 10, 11, 12, 13, 16 e 17 sem tópico.
5. A Teoria do Portal (revisada em 13/11/2026) cobre as lacunas: 34 blocos dela entram em 20 das 26 partes propostas.
6. Proposta A: 26 partes (Leitura e interpretação 18, Morfologia 2, Semântica e estilística 4, Produção de texto 2), cerca de 8 h 40.
7. Proposta B: as mesmas 26 e mais 8 de gramática, por último (34 partes, cerca de 11 h 20).
8. O Portal do PISM I tem blocos de outros módulos (intertextualidade, pontuação, conectivos, modos verbais, persuasão): ficam fora dos slides.
9. Decisão do dono: A1 (sai da apostila também), A2 (sai só dos slides) ou B (fica); a mesma decisão vale para o PISM II.
10. Falhas: cronograma desequilibrado, `plano.md` velho, nomes do Português citados errado nos slides da Literatura, Portal com teoria de outros módulos, falta de lotes Modelo (Semântica e gramática).
