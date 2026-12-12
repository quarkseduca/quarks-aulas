# Estudo · Questões de Língua Portuguesa do PISM I para os slides

Data: 12/12/2026. Só estudo: nada foi criado nos slides, nada gravado no sistema nem no cérebro, nenhum commit. O `cronograma.json` não foi mexido.

**Regra do dono desta conversa (12/12/2026):** "Insira somente aquilo que está no edital mais recente. O que já foi PISM 1 e hoje é outro PISM, coloque no outro PISM. Se não está em nenhum edital, não coloque em lugar nenhum." A decisão antiga de incluir a **gramática normativa fora do programa** (12/10/2026: Fonologia e ortografia no PISM I) **não foi decidida aqui**: está separada na seção 3.3, para o dono escolher.

**Regra das questões (dono, 05/12/2026; `quarks-aulas/CLAUDE.md`):** as questões dos slides não precisam estar na apostila; oficiais ou Modelo do banco (na falta, de lote próximo, com nota), sempre com o código na nota. Gêmeas nunca. Nenhuma questão se repete entre partes e blocos. As dos blocos "Questões do PISM" (fim de cada capítulo, uma por tela, só oficiais) ficam reservadas.

**Fontes lidas:**
- As 12 provas `quarks-cerebro/apostilas/questoes/oficiais/pism1/<ano>/dia1-portugues.md` (2016 a 2027, 84 questões). As provas de Português do PISM II e III não têm campo `Módulo:` nem questão marcada como do Módulo I (diferente da Literatura).
- O edital: `apostilas/programas/portugues-pism.txt` (COPESE, 05/2025). Módulo I = habilidades 1 a 19 (9 gerais e 10 por campo de atuação); Módulo II = 20 a 34; Módulo III = 35 a 44 (e retoma 1 a 9 e 20 a 24). O programa é cumulativo e **não traz lista de tópicos de gramática**.
- Os planos `apostilas/pism1/portugues/plano.md` (mapa habilidade → subcapítulo) e `apostilas/pism2/portugues/plano.md` (onde foram Verbos, Classes de palavras, Pontuação, Intertextualidade e Recursos expressivos).
- O raio-x (`apostilas/raio-x-provas.md`, "PISM I · Língua Portuguesa", 09/12/2026).
- Os 16 lotes Modelo de `questoes/modelos/pism1/portugues/` (215 questões, todas `Módulo: PISM I`), os lotes próximos (`modelos/pism2|pism3|if|cmjf6/portugues/`) e as gêmeas `questoes/gemeas/pism1/portugues/`.
- O plano dos slides: chave `pism1/portugues` do `planejamento/cronograma.json` (21 partes em 5 capítulos: Leitura e interpretação 9, Fonologia e ortografia 6, Morfologia 2, Semântica e estilística 3, Produção de texto 1).
- Os slides existentes: `quarks-aulas/aulas/` inteiro e `quarks-gestao/slides/` (códigos POR- nas notas).

**Sistema (só leitura, 12/12/2026):** GET `importar.php?a=ler` paginado (o banco inteiro: 60.433 questões; 3.217 de Língua Portuguesa) e GET `a=repetidas&parecidas=1&disciplina=Língua Portuguesa`. Nenhuma escrita. A rota `a=ler` não devolve subcapítulo nem etiquetas; a classificação veio dos arquivos do cérebro (que batem com o banco em todo o resto, seção 1.3).

**Scripts desta pasta** (só leem; nada gravam):
- `scripts/questoes_ler.py`: lê as 84 oficiais do cérebro (`--cod POR-0015` mostra uma inteira).
- `scripts/questoes_banco.py SAIDA.json`: baixa a cópia de leitura do banco (só POR-) e as repetidas.
- `scripts/questoes_pism1.py [--md] [--banco SAIDA.json]`: habilidade, subcapítulo dos slides, situação, fronteira, blocos e sobras; confere que as 84 têm situação, que nenhuma se repete nos blocos e que os blocos têm 5 ou 6; com `--banco`, compara com o banco.
- `scripts/questoes_modelos.py [--usados LISTA]`: as 215 Modelo, cada uma com situação, e os lotes próximos (com quantas já estão nos slides do IF).

## Resumo em 10 linhas

1. **84 oficiais** (12 provas, 2016 a 2027; cada uma com 5 objetivas, q01 a q05, e 2 discursivas, lp-a1 e lp-a2). Todas estão no banco com o mesmo código, fonte, ano, gabarito e nível do cérebro; **nenhuma revisada**, nenhuma anulada, nenhuma repetida. Uma teve o gabarito alterado após recurso (POR-0104). As 7 de 2027 entraram com o **gabarito preliminar**.
2. **Válidas no Módulo I atual: 76** (55 objetivas e 21 discursivas). **Fora: 8**, todas de 2017 a 2020: 7 do Módulo II (Verbos, Preposição, conectivo, ponto e vírgula, gerúndio) e 1 de nenhum módulo (artigo). **De 2021 a 2027 as 49 questões cobram só habilidades do Módulo I** (a gramática isolada sumiu da prova depois de 2020).
3. **7 casos de fronteira** (a situação depende de como se lê o edital), para o dono: POR-0091, 0055, 0069, 0075 e 0067 (proponho fora) e POR-0012 e 0018 (proponho dentro). Seção 3.2.
4. **Gramática normativa (Fonologia e ortografia, 6 partes no cronograma): nenhuma oficial do PISM I cobra** acentuação, ortografia, hífen, crase ou fonologia, e **não há Modelo PISM I** desses assuntos. Só 4 oficiais tocam a norma-padrão de passagem (seção 3.3). Decisão do dono.
5. **Habilidades mais cobradas (válidas):** 5 (informação explícita e implícita, 30 menções; principal em 20), 7 (relações entre as partes, 16), 1 (objetivo comunicativo, 14), 8 (verbal e visual, 14), 17 e 18 (10 cada). **Nunca caíram as habilidades 10 e 11** (relato de vivência; força dos argumentos). Subcapítulo que mais cai: Inferências e implícitos (25 das 76).
6. **Fronteira com a Literatura: 16 oficiais usam texto literário** (crônica de Prata e de Verissimo, instruções poéticas de Yoko Ono, poema de **Conceição Evaristo**, canções de Emicida e de Céu); 12 são válidas. Nenhuma pede história da literatura: cobram leitura, figura e recurso expressivo (hab. 18 e 19). Duas (POR-0018 e 0019) usam autora sugerida do Módulo I de Literatura.
7. **Estilo:** textos longos (média de 562 palavras nas objetivas válidas e 467 nas discursivas, até 1.233), quase todo texto serve a 3 a 5 questões, 34% com figura ou tabela (charge, tirinha, postagem, foto). Os slides precisam das **telas de texto-base** antes das questões (molde do Português do IF).
8. **Blocos propostos: 9 arquivos com 49 oficiais** (13 discursivas): Leitura e interpretação 6 blocos (33), Morfologia 1 (5, todas de pronome), Semântica e estilística 1 (6), Produção de texto 1 (5). Fonologia e ortografia sem bloco (nenhuma oficial). **Sobram 27 para as partes.**
9. **Modelo PISM I: 215** (nenhuma revisada, nenhuma gêmea). **Válidas: 147** (19 com ressalva). **Fora: 68** (61 do Módulo II, 2 do III e 5 de nenhum), lotes inteiros de Verbos, Classes de palavras, Estrutura e formação e Pontuação. **Faltam Modelo PISM I** em Semântica (2 partes) e em todo o capítulo Fonologia e ortografia (6 partes); **Hífen não tem Modelo em pasta nenhuma**.
10. **Nenhuma questão de Português do PISM I está nos slides existentes:** os 158 códigos POR- dos slides são do IF (94 oficiais IF, 61 Modelo IF e 3 Modelo PISM III). Falhas na seção 7: classificação de 8 válidas em subcapítulos do Módulo II, 68 Modelo PISM I de outro módulo, a apostila sem o valor do imperativo e sem recursos expressivos, 2027 sem pendência para o gabarito definitivo.

## 1. Todas as oficiais (84)

Legenda:
- "Classificação no banco" = a do cérebro (igual à do banco).
- "Pal." = palavras do enunciado inteiro (texto-base, glossário e comando), como o cérebro guarda cada questão.
- "Habilidade" = número da habilidade do **edital atual** que a questão cobra (a principal primeiro; entre parênteses, a de outro módulo que também toca). Lista completa no fim da seção.
- "Subcapítulo dos slides" = a parte do cronograma `pism1/portugues` onde a questão é ensinada.
- "Situação": Mód. I = válida no Módulo I atual; **Mód. II** = vai para os slides do PISM II; **nenhum** = fora de todos; "(fronteira)" = seção 3.2.
- "Texto literário" = o texto-base é literário (fronteira com a Literatura).
- "Uso": bloco N.k = capítulo N do cronograma, bloco k (seção 4); "sobra (parte)" = vai para uma parte.

| Ano | Nº | Código | Classificação no banco (subcap. › subcap. 2) | Gab. | Tipo | Nív. | Pal. | Habilidade | Subcapítulo dos slides | Situação | Texto literário | Uso | Nota |
|---|---|---|---|---|---|--:|--:|---|---|---|---|---|---|
| 2016 | q01 | POR-0102 | Tipologia textual › Injunção | B | obj. | 2 | 827 | 1, 7 | Tipologia textual | Mód. I | — | sobra (parte) |  |
| 2016 | q02 | POR-0103 | Inferências e implícitos › Ideia principal e secundária | A | obj. | 1 | 820 | 3, 5 | Inferências e implícitos | Mód. I | — | sobra (parte) | nível 1 |
| 2016 | q03 | POR-0104 | Coesão e coerência › Retomada por pronomes e sinônimos | D | obj. | 2 | 903 | 2 | Coesão e coerência | Mód. I | — | bloco 3.1 | gabarito alterado após recurso (D); a 1ª leitura vai para "recompensa" |
| 2016 | q04 | POR-0105 | Funções da linguagem › Conativa ou apelativa | B | obj. | 3 | 821 | 6 | Funções da linguagem | Mód. I | — | bloco 3.1 | discutível: C ("chamar a atenção") próxima de B |
| 2016 | q05 | POR-0106 | Verbos › Tempos e modos | D | obj. | 2 | 825 | 1, 7 | Tipologia textual | Mód. I | — | sobra (parte) | banco: Verbos (subcap. do Mód. II); cobra o valor do imperativo no gênero |
| 2016 | lp-a1 | POR-0107 | Inferências e implícitos › Ideia principal e secundária | (disc.) | disc. | 2 | 515 | 5 | Inferências e implícitos | Mód. I | crônica | sobra (parte) |  |
| 2016 | lp-a2 | POR-0108 | Gêneros textuais › Crônica | (disc.) | disc. | 3 | 552 | 5, 7, 19 | Gêneros textuais | Mód. I | crônica | sobra (parte) | contraste de sentimentos do narrador |
| 2017 | q01 | POR-0085 | Inferências e implícitos › Intenção do autor | C | obj. | 2 | 1167 | 7, 1 | Coesão e coerência | Mód. I | — | sobra (parte) | função da pergunta inicial (progressão) |
| 2017 | q02 | POR-0086 | Verbos › Locuções verbais | A | obj. | 3 | 1171 | 21 | — | **Mód. II** | — | — | locução verbal, auxiliar, sujeito e complemento: Verbos (PISM II 3.2) |
| 2017 | q03 | POR-0087 | Inferências e implícitos › Ideia principal e secundária | C | obj. | 3 | 1280 | 5, 7 | Inferências e implícitos | Mód. I | — | sobra (parte) |  |
| 2017 | q04 | POR-0088 | Gêneros textuais › Infográfico | E | obj. | 3 | 192 | 17, 5 | Gêneros textuais | Mód. I | — | sobra (parte) | tabela |
| 2017 | q05 | POR-0089 | Inferências e implícitos › Pressupostos e subentendidos | A | obj. | 4 | 1335 | 5, 17 | Inferências e implícitos | Mód. I | — | sobra (parte) |  |
| 2017 | lp-a1 | POR-0090 | Gêneros textuais › Crônica | (disc.) | disc. | 2 | 388 | 5, 6 | Inferências e implícitos | Mód. I | crônica | sobra (parte) | contexto: Lacerda e a política dos anos 1950-60 |
| 2017 | lp-a2 | POR-0091 | Coesão e coerência › Conectivos e relações lógicas | (disc.) | disc. | 3 | 428 | 22 (7) | — | **Mód. II** (fronteira) | crônica | — | relação de causa + conector: coesão sequencial (PISM II 1.3) |
| 2018 | q01 | POR-0071 | Variação linguística › Variação social | C | obj. | 2 | 535 | 5, 9 | Variação linguística | Mód. I | — | sobra (parte) |  |
| 2018 | q02 | POR-0072 | Variação linguística › Variação social | B | obj. | 3 | 581 | 4, 5 | Variação linguística | Mód. I | — | sobra (parte) |  |
| 2018 | q03 | POR-0073 | Variação linguística › Variação regional | E | obj. | 2 | 540 | 8, 9 | Variação linguística | Mód. I | — | sobra (parte) |  |
| 2018 | q04 | POR-0074 | Figuras de linguagem › Hipérbole e eufemismo | B | obj. | 3 | 559 | 18, 5 | Figuras de linguagem | Mód. I | — | sobra (parte) | eufemismo definido no enunciado |
| 2018 | q05 | POR-0075 | Verbos › Formas nominais | A | obj. | 3 | 576 | 22 (21) | — | **Mód. II** (fronteira) | — | — | gerúndio com valor adverbial: formas nominais (fora do plano) e relação lógica (hab. 22) |
| 2018 | lp-a1 | POR-0076 | Inferências e implícitos › Pressupostos e subentendidos | (disc.) | disc. | 3 | 347 | 5, 4 | Inferências e implícitos | Mód. I | — | sobra (parte) | resposta UFJF escreve "Carl Segan" |
| 2018 | lp-a2 | POR-0077 | Pronomes › Relativos | (disc.) | disc. | 3 | 381 | 2, 9 | Pronomes | Mód. I | — | bloco 3.1 | "onde" pela norma-padrão: pronome relativo (PISM I 3.3) |
| 2019 | q01 | POR-0064 | Tipologia textual › Injunção | B | obj. | 3 | 145 | 6, 1 | Tipologia textual | Mód. I | instruções poéticas | sobra (parte) | imperativo = sugestão |
| 2019 | q02 | POR-0065 | Verbos › Tempos e modos | C | obj. | 3 | 159 | 21 (9) | — | **Mód. II** | instruções poéticas | — | formação do imperativo (tu × você): Verbos (PISM II 3.2) |
| 2019 | q03 | POR-0066 | Figuras de linguagem › Antítese e paradoxo | D | obj. | 3 | 144 | 18, 5 | Figuras de linguagem | Mód. I | instruções poéticas | sobra (parte) | discutível: C defensável (nota do Quarks no cérebro) |
| 2019 | q04 | POR-0067 | Classes de palavras › Artigo | E | obj. | 3 | 98 | 2? (20) | — | **nenhum** (fronteira) | instruções poéticas | — | artigo definido × indefinido: Artigo está fora dos dois planos |
| 2019 | q05 | POR-0068 | Classes de palavras › Preposição | A | obj. | 2 | 105 | 22, 20 | — | **Mód. II** | instruções poéticas | — | valor das preposições "de" × "para": Preposição (PISM II 3.1) |
| 2019 | lp-a1 | POR-0069 | Pontuação › Ponto e vírgula e dois-pontos | (disc.) | disc. | 3 | 557 | 7? (21) | — | **Mód. II** (fronteira) | — | — | ponto e vírgula na enumeração: Pontuação (PISM II 4.6) |
| 2019 | lp-a2 | POR-0070 | Redação › Resumo | (disc.) | disc. | 3 | 593 | 17, 12 | Redação | Mód. I | — | sobra (parte) | síntese com paráfrase |
| 2020 | q01 | POR-0050 | Inferências e implícitos › Ideia principal e secundária | E | obj. | 2 | 405 | 5 | Inferências e implícitos | Mód. I | — | sobra (parte) |  |
| 2020 | q02 | POR-0051 | Tipologia textual › Injunção | C | obj. | 3 | 419 | 1, 7 | Tipologia textual | Mód. I | — | sobra (parte) | listagem de características (não é injunção pura) |
| 2020 | q03 | POR-0052 | Variação linguística › Registro formal e informal | C | obj. | 3 | 436 | 6, 9 | Variação linguística | Mód. I | — | sobra (parte) |  |
| 2020 | q04 | POR-0053 | Inferências e implícitos › Ideia principal e secundária | D | obj. | 3 | 228 | 5 | Inferências e implícitos | Mód. I | — | sobra (parte) |  |
| 2020 | q05 | POR-0054 | Inferências e implícitos › Ideia principal e secundária | A | obj. | 2 | 629 | 5, 7 | Inferências e implícitos | Mód. I | — | sobra (parte) |  |
| 2020 | lp-a1 | POR-0055 | Verbos › Tempos e modos | (disc.) | disc. | 3 | 486 | 21 (4) | — | **Mód. II** (fronteira) | — | — | presente histórico: Verbos (PISM II 3.2 ensina) |
| 2020 | lp-a2 | POR-0056 | Argumentação › Tese e argumentos | (disc.) | disc. | 3 | 498 | 3, 5, 6 | Argumentação | Mód. I | — | sobra (parte) |  |
| 2021 | q01 | POR-0036 | Inferências e implícitos › Ideia principal e secundária | A | obj. | 2 | 1143 | 5 | Inferências e implícitos | Mód. I | — | bloco 1.6 |  |
| 2021 | q02 | POR-0037 | Tipologia textual › Injunção | D | obj. | 2 | 1127 | 1 | Tipologia textual | Mód. I | — | bloco 1.6 |  |
| 2021 | q03 | POR-0038 | Inferências e implícitos › Pressupostos e subentendidos | B | obj. | 3 | 1158 | 5 | Inferências e implícitos | Mód. I | — | bloco 1.6 | pressuposto de "até" |
| 2021 | q04 | POR-0039 | Verbos › Tempos e modos | E | obj. | 2 | 1130 | 1, 7 | Tipologia textual | Mód. I | — | bloco 1.6 | banco: Verbos (subcap. do Mód. II); cobra o imperativo no tutorial |
| 2021 | q05 | POR-0040 | Inferências e implícitos › Relação entre texto e imagem | A | obj. | 3 | 48 | 8, 13 | Inferências e implícitos | Mód. I | — | bloco 1.6 |  |
| 2021 | lp-a1 | POR-0041 | Coesão e coerência › Coesão referencial | (disc.) | disc. | 3 | 645 | 2 | Pronomes | Mód. I | — | bloco 3.1 | referência de "nós" e "vocês" (banco: Coesão referencial) |
| 2021 | lp-a2 | POR-0042 | Tipologia textual › Injunção | (disc.) | disc. | 2 | 66 | 1, 7 | Tipologia textual | Mód. I | — | bloco 1.6 | produção: panfleto com lacunas (figura) |
| 2022 | q01 | POR-0029 | Inferências e implícitos › Intenção do autor | C | obj. | 2 | 1052 | 1, 16 | Gêneros textuais | Mód. I | — | bloco 1.5 |  |
| 2022 | q02 | POR-0030 | Tipologia textual › Injunção | A | obj. | 4 | 1233 | 7, 1 | Tipologia textual | Mód. I | — | bloco 1.5 | V/F, nível 4 |
| 2022 | q03 | POR-0031 | Estrutura e formação de palavras › Derivação | C | obj. | 3 | 997 | 5, 15 | Inferências e implícitos | Mód. I | — | bloco 1.5 | banco: Estrutura e formação (Mód. II); o enunciado dá o sentido do sufixo |
| 2022 | q04 | POR-0032 | Coesão e coerência › Retomada por pronomes e sinônimos | E | obj. | 2 | 1047 | 2 | Pronomes | Mód. I | — | bloco 3.1 | referente de "ele" (banco: Coesão) |
| 2022 | q05 | POR-0033 | Inferências e implícitos › Ironia e humor | D | obj. | 2 | 50 | 8, 13 | Inferências e implícitos | Mód. I | — | bloco 1.5 |  |
| 2022 | lp-a1 | POR-0034 | Intertextualidade › Paródia e paráfrase | (disc.) | disc. | 2 | 1064 | 17, 12 | Redação | Mód. I | — | sobra (parte) | banco: Intertextualidade › Paródia e paráfrase (Mód. II); é paráfrase como síntese |
| 2022 | lp-a2 | POR-0035 | Inferências e implícitos › Ironia e humor | (disc.) | disc. | 3 | 35 | 8, 13, 14 | Inferências e implícitos | Mód. I | — | bloco 1.5 |  |
| 2023 | q01 | POR-0022 | Inferências e implícitos › Ideia principal e secundária | B | obj. | 3 | 718 | 5, 16 | Redação | Mód. I | — | bloco 7.1 | pesquisa e tomada de notas (estudo e pesquisa) |
| 2023 | q02 | POR-0023 | Inferências e implícitos › Relação entre texto e imagem | D | obj. | 3 | 733 | 8, 7 | Inferências e implícitos | Mód. I | — | sobra (parte) |  |
| 2023 | q03 | POR-0024 | Tipologia textual › Injunção | E | obj. | 2 | 92 | 1, 14 | Tipologia textual | Mód. I | — | bloco 1.4 |  |
| 2023 | q04 | POR-0025 | Inferências e implícitos › Ideia principal e secundária | B | obj. | 2 | 111 | 5, 17 | Redação | Mód. I | — | bloco 7.1 | revisão do rascunho (processo de escrita) |
| 2023 | q05 | POR-0026 | Tipologia textual › Injunção | D | obj. | 2 | 101 | 1, 7 | Tipologia textual | Mód. I | — | bloco 1.4 |  |
| 2023 | lp-a1 | POR-0027 | Redação › Resumo | (disc.) | disc. | 3 | 882 | 16, 17 | Redação | Mód. I | — | bloco 7.1 |  |
| 2023 | lp-a2 | POR-0028 | Redação › Resumo | (disc.) | disc. | 4 | 900 | 17, 16, 8 | Redação | Mód. I | — | bloco 7.1 |  |
| 2024 | q01 | POR-0015 | Gêneros textuais › Notícia e reportagem | E | obj. | 3 | 642 | 14, 1 | Gêneros textuais | Mód. I | — | bloco 1.3 |  |
| 2024 | q02 | POR-0016 | Variação linguística › Variação histórica | B | obj. | 2 | 671 | 9, 6 | Variação linguística | Mód. I | — | bloco 1.3 | variação histórica (grafias de 1924) |
| 2024 | q03 | POR-0017 | Argumentação › Tese e argumentos | D | obj. | 3 | 664 | 3, 5 | Argumentação | Mód. I | — | bloco 1.3 |  |
| 2024 | q04 | POR-0018 | Estilística › Recursos expressivos | B | obj. | 3 | 293 | 18, 7 | Figuras de linguagem | Mód. I (fronteira) | poema (C. Evaristo) | bloco 1.4 | banco: Estilística › Recursos expressivos (plano: Mód. II); hab. 18 é do Mód. I |
| 2024 | q05 | POR-0019 | Figuras de linguagem › Metáfora e comparação | C | obj. | 2 | 265 | 18 | Figuras de linguagem | Mód. I | poema (C. Evaristo) | bloco 1.4 |  |
| 2024 | lp-a1 | POR-0020 | Funções da linguagem › Conativa ou apelativa | (disc.) | disc. | 3 | 201 | 1, 7, 6 | Funções da linguagem | Mód. I | — | sobra (parte) | efeito do imperativo nos títulos |
| 2024 | lp-a2 | POR-0021 | Gêneros textuais › Charge e tirinha | (disc.) | disc. | 4 | 306 | 8, 13 | Gêneros textuais | Mód. I | — | bloco 1.4 | charge |
| 2025 | q01 | POR-0008 | Inferências e implícitos › Pressupostos e subentendidos | A | obj. | 3 | 250 | 5, 13 | Inferências e implícitos | Mód. I | canção (Emicida) | bloco 1.2 |  |
| 2025 | q02 | POR-0009 | Estilística › Discurso direto, indireto e indireto livre | D | obj. | 2 | 250 | 4, 12 | Estilística | Mód. I | canção (Emicida) | bloco 6.1 | discurso direto |
| 2025 | q03 | POR-0010 | Figuras de linguagem › Metáfora e comparação | C | obj. | 3 | 319 | 18, 8 | Figuras de linguagem | Mód. I | canção (Emicida) | bloco 1.2 |  |
| 2025 | q04 | POR-0011 | Variação linguística › Registro formal e informal | B | obj. | 4 | 677 | 9, 6 | Variação linguística | Mód. I | — | bloco 1.3 | fala × escrita (Marcuschi), nível 4 |
| 2025 | q05 | POR-0012 | Estilística › Recursos expressivos | A | obj. | 2 | 372 | 18 (20) | Estilística | Mód. I (fronteira) | — | bloco 6.1 | diminutivo pejorativo; plano põe Recursos expressivos no Mód. II |
| 2025 | lp-a1 | POR-0013 | Inferências e implícitos › Intenção do autor | (disc.) | disc. | 3 | 714 | 5, 12 | Inferências e implícitos | Mód. I | — | bloco 1.3 | "babysitter às avessas" |
| 2025 | lp-a2 | POR-0014 | Inferências e implícitos › Ideia principal e secundária | (disc.) | disc. | 3 | 732 | 5, 3 | Inferências e implícitos | Mód. I | — | bloco 1.3 |  |
| 2026 | q01 | POR-0003 | Inferências e implícitos › Ideia principal e secundária | C | obj. | 2 | 630 | 5, 14 | Inferências e implícitos | Mód. I | — | bloco 1.2 |  |
| 2026 | q02 | POR-0004 | Inferências e implícitos › Ideia principal e secundária | C | obj. | 3 | 614 | 17, 7 | Redação | Mód. I | — | bloco 7.1 | síntese do quadro de orientações |
| 2026 | q03 | POR-0001 | Pontuação › Aspas, parênteses e travessão | A | obj. | 3 | 299 | 4, 15 | Gêneros textuais | Mód. I | — | bloco 1.2 | banco: Pontuação (Mód. II); cobra aspas, pergunta e discurso direto na notícia |
| 2026 | q04 | POR-0002 | Inferências e implícitos › Relação entre texto e imagem | B | obj. | 2 | 45 | 8, 13 | Inferências e implícitos | Mód. I | — | bloco 1.1 | charge |
| 2026 | q05 | POR-0006 | Inferências e implícitos › Relação entre texto e imagem | B | obj. | 3 | 44 | 8, 13 | Inferências e implícitos | Mód. I | — | bloco 1.1 | alt. D "Iinteligência", B e D "demostrando": conferir no PDF |
| 2026 | lp-a1 | POR-0005 | Gêneros textuais › Infográfico | (disc.) | disc. | 3 | 173 | 17, 5 | Gêneros textuais | Mód. I | — | bloco 1.2 | tabela |
| 2026 | lp-a2 | POR-0007 | Inferências e implícitos › Relação entre texto e imagem | (disc.) | disc. | 3 | 359 | 8, 5, 17 | Inferências e implícitos | Mód. I | — | bloco 1.2 |  |
| 2027 | q01 | POR-3112 | Inferências e implícitos › Intenção do autor | E | obj. | 3 | 547 | 5, 14 | Inferências e implícitos | Mód. I | — | bloco 1.1 | gabarito preliminar |
| 2027 | q02 | POR-3113 | Intertextualidade › Citação e alusão | D | obj. | 4 | 591 | 12, 4, 7 | Estilística | Mód. I | — | bloco 6.1 | banco: Intertextualidade (Mód. II); função da citação; E tentadora; gabarito preliminar |
| 2027 | q03 | POR-3114 | Figuras de linguagem › Personificação | A | obj. | 2 | 21 | 18, 8 | Figuras de linguagem | Mód. I | — | bloco 1.1 | gabarito preliminar |
| 2027 | q04 | POR-3115 | Inferências e implícitos › Pressupostos e subentendidos | B | obj. | 3 | 20 | 13, 8 | Inferências e implícitos | Mód. I | — | bloco 1.1 | gabarito preliminar |
| 2027 | q05 | POR-3116 | Figuras de linguagem › Metáfora e comparação | C | obj. | 3 | 155 | 18, 19 | Semântica | Mód. I | canção (Céu) | bloco 6.1 | metáfora "amor pixelado"; gabarito preliminar |
| 2027 | lp-a1 | POR-3117 | Semântica › Polissemia e ambiguidade | (disc.) | disc. | 3 | 161 | 18, 2 | Semântica | Mód. I | canção (Céu) | bloco 6.1 | "nós" substantivo × pronome; gabarito preliminar |
| 2027 | lp-a2 | POR-3118 | Figuras de linguagem › Metáfora e comparação | (disc.) | disc. | 3 | 298 | 18, 8, 5 | Semântica | Mód. I | — | bloco 6.1 | "detox" sentido original × figurado; gabarito preliminar |

**As habilidades do Módulo I** (resumo do edital, para ler a coluna): 1 objetivo comunicativo do gênero; 2 coesão lexical e referencial; 3 tema, tese e argumentos; 4 inserção do discurso do outro (direto, indireto, tempo verbal, referenciação); 5 informação explícita e implícita; 6 texto e condições de produção; 7 relações entre as partes, construção composicional, progressão, "relações lógico-discursivas"; 8 signos verbais e visuais; 9 gramática tradicional × gramáticas de uso, variação, norma-padrão; 10 relato de vivências; 11 força dos argumentos; 12 endossar, esclarecer ou contrapor pontos de vista (referenciação, paráfrase, discurso direto e indireto); 13 textos de práticas não institucionalizadas (charge, meme, letra de música, slam); 14 objetivo comunicativo no jornalístico-midiático; 15 recorte e escolhas no texto noticioso; 16 contexto de produção no estudo e pesquisa; 17 seleção, comparação e hierarquia de informações, sínteses, esquemas; 18 figuras de linguagem e **outros recursos linguísticos expressivos** no meio artístico-cultural; 19 apreciação estética. Do Módulo II, as que aparecem nesta análise: 20 valor expressivo das seleções lexicais; 21 modalização (verbos modais, **tempo e modo verbais**, advérbios, construções sintáticas); 22 **coesão sequencial** (causa, consequência, tempo, finalidade…); 23 **intertextualidade** (paráfrase, paródia, estilização).

### 1.1 Os textos de cada prova

| Prova | Questões objetivas (q01 a q05) | Discursivas (lp-a1, lp-a2) |
|---|---|---|
| 2016 | post de blog sobre procrastinação (5 dicas) | crônica de Antonio Prata (a gaveta) |
| 2017 | "Importância da atividade física" + tabela de treino (academia) | crônica de L. F. Verissimo (Almiro, Cicinha e o Lacerda) |
| 2018 | texto sobre gírias + 3 figuras | biografia de Carl Sagan |
| 2019 | Yoko Ono, *Grapefruit* (instruções poéticas) | entrevista de Cristiane Tavares (os silêncios da infância) |
| 2020 | dois textos sobre memes (UOL; Nova Escola, Dawkins) | biografia de Júlia Lopes de Almeida |
| 2021 | "Como se tornar um ativista" (wikiHow), post de Nayara e tirinha de Magô Pool | fala de Paloma (greve pelo clima); panfleto a completar |
| 2022 | post da biblioteca da UFRGS sobre plágio; reportagem "o plagiável sucesso" (El País); print da live de Adele | plágio (paráfrase); tuíte do Burger King |
| 2023 | palestra de Darcilia Simões (pesquisa e tomada de notas); tirinha do Armandinho; postagens @academique | a mesma palestra; postagem @academique |
| 2024 | notícia do Lance! e ofício do Vasco (1924); biografia de Abdias + poema "Dias de kizomba" (Conceição Evaristo) | sumário do *Pequeno manual antirracista* (Djamila Ribeiro); texto + charge de Benett |
| 2025 | canção "A ordem natural das coisas" (Emicida) + post; relatos "Eu, empregada doméstica" + Marcuschi | reportagem sobre mães solo e telas |
| 2026 | reportagem (Fapesp) sobre IA nas universidades; notícia do "marido perfeito"; charge do Cerrado (Jean Galvão); charge da IA + foto | tabela do uso de IA por departamento; resumo sobre IA + foto |
| 2027 | reportagem (CNN) sobre "brain rot"; charge do gato e do cachorro; canção "Amor pixelado" (Céu) | a mesma canção; reportagem e post sobre "detox" |

### 1.2 Conferência com o banco (GET `a=ler` e `a=repetidas`, 12/12/2026)
- Os 84 códigos existem uma vez só no banco, com fonte "PISM I", o mesmo ano, gabarito, nível e tipo do cérebro; o enunciado e as alternativas são iguais (comparados sem espaços e pontuação). **Nenhuma revisada** (bloqueada).
- Todas as figuras citadas no cérebro existem (`oficiais/pism1/<ano>/figuras/`). Todas as 24 discursivas trazem a resposta esperada da UFJF e a resolução.
- `a=repetidas`: nenhum grupo nem par parecido com questão do PISM I. (Há 4 grupos iguais no PISM III 2017; seção 7, item 9.)
- Gêmeas PISM I de Português: 14 (POR-3136 a POR-3149, duas de cada oficial de 2027). Nenhum lote Modelo PISM I tem `Gêmea de`.
- Gabarito: alterado após recurso só na POR-0104 (D, retificação de 19/04/2016, já explicado na resolução). Anuladas: nenhuma. **2027 (POR-3112 a POR-3118): gabarito preliminar** (commit ce1500639 do cérebro, 09/12/2026).

## 2. Raio-x das 76 válidas

### 2.1 Por subcapítulo dos slides e por ano

| Subcapítulo dos slides | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | Total | disc. | nos blocos | sobras |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Gêneros textuais | 1 | 1 | · | · | · | · | 1 | · | 2 | · | 2 | · | 7 | 3 | 5 | 2 |
| Tipologia textual | 2 | · | · | 1 | 1 | 3 | 1 | 2 | · | · | · | · | 10 | 1 | 6 | 4 |
| Coesão e coerência | 1 | 1 | · | · | · | · | · | · | · | · | · | · | 2 | 0 | 1 | 1 |
| Inferências e implícitos | 2 | 3 | 1 | · | 3 | 3 | 3 | 1 | · | 3 | 4 | 2 | 25 | 7 | 15 | 10 |
| Figuras de linguagem | · | · | 1 | 1 | · | · | · | · | 2 | 1 | · | 1 | 6 | 0 | 4 | 2 |
| Variação linguística | · | · | 3 | · | 1 | · | · | · | 1 | 1 | · | · | 6 | 0 | 2 | 4 |
| Funções da linguagem | 1 | · | · | · | · | · | · | · | 1 | · | · | · | 2 | 1 | 1 | 1 |
| Argumentação | · | · | · | · | 1 | · | · | · | 1 | · | · | · | 2 | 1 | 1 | 1 |
| Pronomes | · | · | 1 | · | · | 1 | 1 | · | · | · | · | · | 3 | 2 | 3 | 0 |
| Semântica | · | · | · | · | · | · | · | · | · | · | · | 3 | 3 | 2 | 3 | 0 |
| Estilística | · | · | · | · | · | · | · | · | · | 2 | · | 1 | 3 | 0 | 3 | 0 |
| Redação | · | · | · | 1 | · | · | 1 | 4 | · | · | 1 | · | 7 | 4 | 5 | 2 |
| **Total** | 7 | 5 | 6 | 3 | 6 | 7 | 7 | 7 | 7 | 7 | 7 | 7 | **76** | **21** | **49** | **27** |

Diferenças para a classificação do banco (o raio-x conta pelo banco): POR-0041 e POR-0032 (banco: Coesão) e POR-0077 contam aqui em Pronomes; POR-0022, 0025, 0004 (banco: Inferências) e POR-0034 (banco: Intertextualidade) em Redação; POR-3116 (banco: Figuras) em Semântica; POR-0106 e 0039 (banco: Verbos) em Tipologia; POR-0031 (banco: Estrutura e formação) em Inferências; POR-0001 (banco: Pontuação) em Gêneros; POR-3113 (banco: Intertextualidade) e POR-0012 (banco: Estilística) em Estilística; POR-0018 (banco: Estilística) em Figuras.

### 2.2 Habilidades, níveis e gabaritos (válidas)
- **Habilidades** (todas as menções; principal entre parênteses): 5 = 30 (20), 7 = 16 (2), 1 = 14 (10), 8 = 14 (9), 17 = 10 (6), 18 = 10 (10), 6 = 8 (3), 13 = 8 (1), 9 = 6 (2), 2 = 5 (4), 4 = 5 (3), 12 = 5 (1), 14 = 5 (1), 3 = 4 (3), 16 = 4 (1), 15 = 2, 19 = 2. **Nunca: 10 e 11.**
- **Níveis:** 1 de nível 1, 28 de nível 2, 41 de nível 3, 6 de nível 4 (média 2,7; nenhuma de nível 5).
- **Gabaritos das 55 objetivas válidas:** B 14, C 12, D 11, A 10, E 8.
- **Virada de 2021:** as 8 que saem são de 2017 (2), 2018 (1), 2019 (4) e 2020 (1): perguntas de gramática isolada (locução verbal, formação do imperativo, artigo, preposição, gerúndio, conectivo, ponto e vírgula, presente histórico). De 2021 a 2027, as 49 questões cobram leitura, gênero, texto e imagem e recurso expressivo.

### 2.3 Estilo da banca
- **Tamanho:** objetivas válidas com 562 palavras em média, discursivas com 467; as maiores, POR-0030 (1.233), 0038 (1.158), 0036 (1.143). O cérebro repete o texto inteiro em cada questão do mesmo texto, então a leitura real é um texto de 300 a 1.100 palavras para 3 a 5 questões.
- **Texto compartilhado e comparação:** quase todas as provas têm 2 ou 3 textos para as 7 questões; comparação de dois textos (post × tirinha, texto × charge, canção × post, palestra × tirinha) em cerca de 12 das 76.
- **Gêneros:** notícia, reportagem, post, tutorial, palestra, biografia, entrevista, crônica, canção, poema, charge, tirinha, tabela, postagem de rede social, ofício. Recurso visual (figura ou tabela) em 26 das 76 válidas (34%).
- **Formato das objetivas:** "o propósito comunicativo do texto é", "depreende-se", "a relação de sentido entre os textos é de", "o uso de X tem o efeito de", "o recurso que produz o efeito cômico é"; V/F (POR-0030); "assinale a CORRETA" (POR-3112). Alternativas com duas partes (nome + justificativa) em 2025 a 2027.
- **Discursivas:** "explique com suas palavras", "justifique com base no texto", "indique uma diferença e uma semelhança", "reescreva", "redija um pequeno texto", produção (panfleto, POR-0042). Respostas curtas (5 a 8 linhas).
- **Distratores (raio-x):** afirma fato falso (23%), extrapola (11%), define errado (5%), contradiz o texto (5%), troca conceito (5%).

### 2.4 Fronteira com a Literatura (16 com texto literário; 12 válidas)

| Código | Texto | Situação | O que cobra |
|---|---|---|---|
| POR-0107, 0108 | crônica de Antonio Prata | Mód. I | informação do texto; contraste de sentimentos do narrador |
| POR-0090 | crônica de Verissimo | Mód. I | inferência (contexto político dado pela crônica) |
| POR-0091 | crônica de Verissimo | Mód. II | conector de causa |
| POR-0064, 0066 | Yoko Ono, instruções poéticas | Mód. I | valor do imperativo; estranhamento (imagem poética) |
| POR-0065, 0067, 0068 | Yoko Ono | Mód. II / nenhum | formação do imperativo, artigo, preposição |
| POR-0018, 0019 | **Conceição Evaristo**, "Dias de kizomba" | Mód. I | recurso gráfico "Ab(dias)"; metáfora |
| POR-0008, 0009, 0010 | Emicida, canção | Mód. I | inferência; discurso direto; metáfora |
| POR-3116, 3117 | Céu, canção | Mód. I | metáfora "amor pixelado"; "nós" substantivo × pronome |

- Nenhuma pede escola literária, autor ou obra: tudo se resolve com o texto e o contexto dado no enunciado. São Português do Módulo I (hab. 5, 18, 19).
- **Conceição Evaristo** é autora sugerida do Módulo I de Literatura e cai também na prova de Literatura (LIT-0017, 0069, 0070, 0012, 0035). Nos slides de Português, dar só o contexto do Texto II da prova (Abdias), sem aula de literatura.
- **Canções:** a Literatura do PISM I cobra canção quase todo ano ("Literatura e outras artes"; gêneros poéticos populares). Nos slides de Português, a canção é texto para leitura e figura, sem análise de gênero poético.
- Os lotes Modelo PISM I de Português usam muito texto literário de domínio público (Machado, Camões, Gonçalves Dias, Casimiro, Bilac, Euclides, Lima Barreto): é a regra dos lotes (só domínio público) e cobra Português, mas Machado e o Romantismo são da Literatura do PISM II. Não é motivo para tirar; vale a nota "texto usado só para a leitura".

## 3. Fora do Módulo I, fronteira, gramática normativa e discutíveis

### 3.1 Fora (8)

| Código | Prova | O que cobra | Para onde | Por quê |
|---|---|---|---|---|
| POR-0086 | 2017 q02 | locução "vem assumindo": tempo do auxiliar, sujeito, complemento | **PISM II** (Verbos 3.2) | hab. 21 (tempo e modo verbais) e análise sintática; sem habilidade do Mód. I |
| POR-0091 | 2017 lp-a2 | relação de causa entre frases justapostas e o conector | **PISM II** (Coesão sequencial 1.3) | hab. 22 (fronteira) |
| POR-0075 | 2018 q05 | gerúndio com função adverbial de modo | **PISM II** | formas nominais estão fora dos dois planos; a relação de modo é coesão sequencial (hab. 22) (fronteira) |
| POR-0065 | 2019 q02 | formação do imperativo afirmativo (tu × você) | **PISM II** (Verbos 3.2) | morfologia verbal (hab. 21) |
| POR-0067 | 2019 q04 | artigo definido × indefinido | **nenhum** | Artigo está fora do plano do PISM I e não entrou no do PISM II (fronteira) |
| POR-0068 | 2019 q05 | valor das preposições "de" × "para" | **PISM II** (Preposição 3.1) | hab. 22 e 20 |
| POR-0069 | 2019 lp-a1 | uso do ponto e vírgula numa enumeração | **PISM II** (Pontuação 4.6) | Pontuação não é citada no edital; o plano a pôs no Mód. II (fronteira) |
| POR-0055 | 2020 lp-a1 | presente histórico numa biografia | **PISM II** (Verbos 3.2, que ensina o presente histórico) | hab. 21 (fronteira) |

### 3.2 Fronteira (decisão do dono)

| Código | Proposta | Leitura alternativa |
|---|---|---|
| POR-0091 | fora (Mód. II) | a hab. 7 do Mód. I fala em "relações lógico-discursivas"; mas o conector e a causa são o centro da hab. 22 |
| POR-0055 | fora (Mód. II) | a hab. 4 do Mód. I cita "marcadores de tempo verbal" (no discurso do outro); a pergunta é sobre o tempo, não sobre fala citada |
| POR-0069 | fora (Mód. II) | a hab. 7 do Mód. I ("organizando informações") acolheria o ponto e vírgula |
| POR-0075 | fora (Mód. II) | ou "nenhum": formas nominais estão fora dos dois planos |
| POR-0067 | fora (nenhum) | ou Mód. I pela hab. 2 (o artigo definido marca referente conhecido); ou Mód. II, junto com a POR-0068 (mesmo texto) |
| POR-0012 | **dentro** (Mód. I, hab. 18) | o diminutivo pejorativo em relatos de rede social é "seleção lexical" (hab. 20, Mód. II), e o plano pôs Recursos expressivos no Mód. II; mas a hab. 18 do Mód. I cita "outros recursos linguísticos expressivos" e a banca a pôs na prova do PISM I |
| POR-0018 | **dentro** (Mód. I, hab. 18) | mesma dúvida do plano; aqui o recurso está num poema (meio artístico-cultural), que é o texto da hab. 18 |

Ficam **válidas, com reclassificação proposta** (seção 7, item 1), as que o banco põe em subcapítulo do Módulo II mas cobram habilidade do Módulo I: POR-0106 e 0039 (valor do imperativo no gênero, hab. 1 e 7), POR-0031 (sentido de "plagiável", dado no enunciado; hab. 5 e 15), POR-0001 (aspas e discurso direto na notícia, hab. 4 e 15), POR-0034 (paráfrase como síntese, hab. 17 e 12) e POR-3113 (função da citação, hab. 12 e 4).

### 3.3 Gramática normativa fora do programa (à parte, para o dono escolher)

A decisão de 12/10/2026 pôs **Fonologia e ortografia** (Acentuação gráfica, Ortografia, Hífen, Crase, Fonologia) no PISM I como revisão gramatical. O cronograma `pism1/portugues` tem **6 partes** desse capítulo. O edital atual não cita nenhum desses assuntos em módulo nenhum.

**O que as questões mostram:**
- **Oficiais do PISM I que cobram esses assuntos: 0.** Em todas as provas do PISM (I, II e III, 2016 a 2027), só 2 oficiais do capítulo: POR-0250 e POR-0255 (PISM III 2017, Ortografia, os porquês), que são a mesma questão repetida (seção 7, item 9).
- **Oficiais do PISM I que tocam a norma-padrão de passagem** (nenhuma é de Fonologia e ortografia):

| Código | O que toca | Situação |
|---|---|---|
| POR-0077 (2018 lp-a2) | "onde" pela gramática normativa (só lugar físico) | Mód. I (Pronomes relativos, hab. 2 e 9) |
| POR-0016 (2024 q02) | grafias de 1924 ("acto", "Officio", "acceitar") como variação histórica | Mód. I (Variação, hab. 9) |
| POR-0065 (2019 q02) | formação do imperativo pela gramática tradicional | Mód. II |
| POR-0052 (2020 q03) | alternativa D: troca de dois-pontos por ponto "sem desobediência ao padrão" | Mód. I (a questão é de registro; a D é distrator) |

- **Modelo PISM I desses assuntos: 0** (não há lote de Acentuação, Ortografia, Hífen, Crase nem Fonologia em `modelos/pism1/portugues/`).
- **Lotes próximos que existem** (com nota "lote próximo"): Acentuação gráfica, Modelo IF (15; 3 já nos slides do IF); Ortografia, Modelo IF (10; 2 nos slides do IF) e Modelo PISM III (10, 5 discursivas); Crase, Modelo IF (10; 2 nos slides do IF); Fonologia, só Modelo CMJF do 6º ano (30, nível baixo); **Hífen: nenhum lote em pasta nenhuma**.

**As duas saídas e o que cada uma pede:**
- **Manter a revisão gramatical** (decisão de 12/10/2026): as 6 partes ficam, **sem bloco "Questões do PISM"** (não há oficial), com Modelo de lote próximo (IF, PISM III, CMJF) e um lote novo de Hífen (e, se o dono quiser, lotes Modelo PISM I próprios dos cinco assuntos).
- **Seguir só o edital** (regra de 12/12/2026): as 6 partes saem do cronograma do PISM I; nenhuma oficial do PISM I se perde.

### 3.4 Gabaritos discutíveis e erros de texto (usar com o gabarito oficial e nota)
- **POR-0104** (2016 q03), gabarito D (estratégia), **alterado pela UFJF após recurso**; a primeira leitura vai para A (recompensa). A resolução do cérebro já explica: manter a nota no slide.
- **POR-0105** (2016 q04), gabarito B ("aproximar o texto do leitor"). A C ("chamar a atenção do leitor") é a definição escolar da função conativa e muitos marcam C. Nota: "B é o efeito do 'você' ao longo do texto; C seria o efeito de um título ou de uma pergunta".
- **POR-0066** (2019 q03), gabarito D. O cérebro já tem "Nota do Quarks: C também é defensável".
- **POR-3113** (2027 q02), gabarito D (preliminar). A E (sentido individual hoje × social em Thoreau) tem apoio parcial no texto; a resolução do cérebro rebate. Conferir no gabarito definitivo.
- **2027 inteiro (POR-3112 a 3118): gabarito preliminar.** Estão nos blocos 1.1 (3112, 3114, 3115) e 6.1 (3113, 3116, 3117, 3118).
- Erros de digitação que não mudam a resposta: POR-0006 ("Iinteligência" na D; "demostrando" na B e na D), POR-3112 e 3113 ("https:cnnbrasil" na fonte), POR-0076 ("Carl Segan" na resposta da UFJF; o cérebro já avisa), POR-0106 (o enunciado chama o imperativo de "tempo verbal"; o cérebro já avisa). Conferir no PDF se os de 2026 e 2027 são da prova ou da transcrição.

## 4. Blocos "Questões do PISM" por capítulo e sobras para as partes

**Base.** O cronograma `pism1/portugues` tem 5 capítulos: Leitura e interpretação (cap. 1, 9 partes), Fonologia e ortografia (cap. 2, 6 partes), Morfologia (cap. 3, só Pronomes, 2 partes), Semântica e estilística (cap. 6, 3 partes) e Produção de texto (cap. 7, 1 parte). Não existe ordem do AE para Português (como na Literatura); vale a ordem da apostila.

**Critério** (o da Literatura do PISM I, ajustado ao Português):
- só oficiais válidas, uma por tela, com as **telas de texto-base antes** (molde de `aulas/portugues/if/leitura-questoes-if.html`, cerca de 300 palavras por tela, glossário e fonte no pé);
- cada arquivo com cerca de 20 minutos: **5 ou 6 questões**, no máximo 2 discursivas;
- questões do mesmo texto ficam juntas; cada bloco junta uma ou duas provas, para mostrar menos textos;
- recentes (2021 a 2027) nos blocos; as de 2016 a 2020 viram sobras das partes, quase todas;
- capítulo com menos de 5 oficiais não tem bloco.

### Leitura e interpretação (cap. 1): 6 blocos, 33 oficiais

| Bloco | Questões | disc. | Telas de texto (estimativa) |
|---|---|--:|---|
| **Leitura e interpretação · Questões do PISM · Parte 1 de 6**: charge, reportagem e texto e imagem | POR-3112 (2027 q01)†, POR-3114 (2027 q03)†, POR-3115 (2027 q04)†, POR-0002 (2026 q04), POR-0006 (2026 q05)\* | 0 | 4 a 5 (reportagem "brain rot", 2; três charges e a foto nas próprias telas ou em telas de figura) |
| **Parte 2 de 6**: reportagem, notícia, tabela e canção | POR-0003 (2026 q01), POR-0001 (2026 q03), POR-0005 (2026 lp-a1, disc.), POR-0007 (2026 lp-a2, disc.), POR-0008 (2025 q01), POR-0010 (2025 q03) | 2 | 6 (reportagem da Fapesp 2; notícia 1; resumo + foto 1; canção de Emicida + post 2) |
| **Parte 3 de 6**: notícia e ofício, relatos e reportagem | POR-0015 (2024 q01), POR-0016 (2024 q02), POR-0017 (2024 q03), POR-0011 (2025 q04), POR-0013 (2025 lp-a1, disc.), POR-0014 (2025 lp-a2, disc.) | 2 | 7 a 8 (o mais pesado: notícia + ofício 2 a 3; relatos + Marcuschi 2 a 3; mães solo 2 a 3) |
| **Parte 4 de 6**: poema, charge e postagem | POR-0018 (2024 q04), POR-0019 (2024 q05), POR-0021 (2024 lp-a2, disc.), POR-0024 (2023 q03), POR-0026 (2023 q05) | 1 | 4 (Abdias + poema 1; texto + charge 1 a 2; postagens 1) |
| **Parte 5 de 6**: plágio no post, na reportagem e nas redes | POR-0029 (2022 q01), POR-0030 (2022 q02), POR-0031 (2022 q03), POR-0033 (2022 q05), POR-0035 (2022 lp-a2, disc.) | 1 | 7 (post da UFRGS 3 a 4; El País 3; prints nas telas) |
| **Parte 6 de 6**: tutorial, post e tirinha | POR-0036 (2021 q01), POR-0037 (2021 q02), POR-0038 (2021 q03), POR-0039 (2021 q04), POR-0040 (2021 q05), POR-0042 (2021 lp-a2, disc.) | 1 | 5 a 6 (wikiHow 4; post e tirinha 1; panfleto na tela) |

### Fonologia e ortografia (cap. 2): sem bloco
Nenhuma oficial do PISM I (seção 3.3).

### Morfologia (cap. 3, Pronomes): 1 bloco, 5 oficiais

| Bloco | Questões | disc. | Telas de texto |
|---|---|--:|---|
| **Morfologia · Questões do PISM**: a quem o pronome se refere | POR-0104 (2016 q03)\*, POR-0105 (2016 q04)\*, POR-0032 (2022 q04), POR-0041 (2021 lp-a1, disc.), POR-0077 (2018 lp-a2, disc.) | 2 | 5 a 6 (procrastinação 3; os trechos da 0032 e da 0041 já vêm no comando; Carl Sagan 1) |

Só há uma oficial classificada em Pronomes (POR-0077). As outras quatro cobram o referente de pronomes ("ela", "ele", "nós" e "vocês") e o efeito do "você", e o banco as põe em Coesão (0104, 0032, 0041) e em Funções (0105). A apostila do PISM I ensina pronome como recurso de coesão em Pronomes (3.3): elas cabem no bloco do capítulo. Sem esse bloco, Morfologia ficaria sem bloco, e Coesão e coerência teria 4 oficiais.

### Semântica e estilística (cap. 6): 1 bloco, 6 oficiais

| Bloco | Questões | disc. | Telas de texto |
|---|---|--:|---|
| **Semântica e estilística · Questões do PISM**: sentidos, discurso do outro e recursos expressivos | POR-0009 (2025 q02), POR-0012 (2025 q05)‡, POR-3113 (2027 q02)†\*, POR-3116 (2027 q05)†, POR-3117 (2027 lp-a1, disc.)†, POR-3118 (2027 lp-a2, disc.)† | 2 | 4 a 5 (canção de Céu 1; detox + post 1; Emicida, relatos e "brain rot" já vistos nos blocos 1.1 a 1.3: mostrar só o trecho de cada pergunta, com a nota "texto já visto") |

### Produção de texto (cap. 7): 1 bloco, 5 oficiais

| Bloco | Questões | disc. | Telas de texto |
|---|---|--:|---|
| **Produção de texto · Questões do PISM**: estudo e pesquisa, síntese e revisão | POR-0022 (2023 q01), POR-0025 (2023 q04), POR-0027 (2023 lp-a1, disc.), POR-0028 (2023 lp-a2, disc.), POR-0004 (2026 q02) | 2 | 4 a 5 (palestra de Darcilia Simões 2 a 3; postagens 1; o quadro da reportagem da Fapesp, já vista no bloco 1.2) |

A prova de 2023 é quase toda de estudo e pesquisa (hab. 16 e 17, as da apostila de Produção de texto): a palestra sobre tomada de notas, a postagem sobre revisão do rascunho e as duas discursivas sobre fichamento, resumo e resenha. A POR-0004 (síntese de um quadro) completa.

†Gabarito preliminar de 2027. \*Com nota da seção 3.4. ‡Fronteira (seção 3.2).

**Somando:** 9 arquivos de bloco com **49 oficiais** (13 discursivas); **27 sobras**; 8 fora. Conferido no script: nenhuma repetida e as 76 válidas usadas uma vez só.

**Texto que aparece duas vezes** (questões diferentes, mesmo texto): Emicida (0008, 0010 no bloco 1.2; 0009 no 6), relatos de domésticas (0011 no 1.3; 0012 no 6), "brain rot" (3112 no 1.1; 3113 no 6), reportagem da Fapesp (0003 no 1.2; 0004 no 7), procrastinação (0104, 0105 no bloco 3; 0102, 0103, 0106 nas partes), "plagiável" (0031 no 1.5; 0032 no 3), palestra de 2023 (0022 no 7; 0023 nas partes), Paloma e o wikiHow (0041 no 3; 0036 a 0040 no 1.6), Carl Sagan (0077 no 3; 0076 nas partes), postagens de 2023 (0024, 0026 no 1.4; 0025, 0028 no 7). Não é repetição de questão; vale a nota "texto já visto".

### Sobras para as partes (27)

| Parte (subcapítulo) | Oficiais | Observação |
|---|---|---|
| Gêneros textuais (2 partes) | POR-0108 (2016 lp-a2, disc.), POR-0088 (2017 q04) | a 0108 na parte de crônica, conto e poema; a 0088 (tabela) na de infográfico |
| Tipologia textual | POR-0102 (2016 q01), POR-0106 (2016 q05), POR-0064 (2019 q01), POR-0051 (2020 q02) | três sobre o imperativo na injunção (conselho, sugestão); a 0051 separa listagem de passos |
| Coesão e coerência | POR-0085 (2017 q01) | a pergunta que abre o texto e introduz a definição |
| Inferências e implícitos | POR-0103 (2016 q02), POR-0107 (2016 lp-a1, disc.), POR-0087 (2017 q03), POR-0089 (2017 q05), POR-0090 (2017 lp-a1, disc.), POR-0076 (2018 lp-a1, disc.), POR-0050 (2020 q01), POR-0053 (2020 q04), POR-0054 (2020 q05), POR-0023 (2023 q02) | sobra de sobra: a parte tem 5 tópicos; usar 3 ou 4 e deixar o resto para listas |
| Figuras de linguagem | POR-0074 (2018 q04, eufemismo), POR-0066 (2019 q03)\* | |
| Variação linguística | POR-0071, POR-0072, POR-0073 (2018, gírias), POR-0052 (2020 q03, registro) | |
| Funções da linguagem | POR-0020 (2024 lp-a1, disc.) | efeito do imperativo nos títulos do manual |
| Argumentação | POR-0056 (2020 lp-a2, disc.) | |
| Redação | POR-0070 (2019 lp-a2, disc., síntese), POR-0034 (2022 lp-a1, disc., paráfrase) | |
| Pronomes (2 partes), Semântica (2 partes), Estilística | nenhuma | as oficiais desses assuntos estão nos blocos dos capítulos 3 e 6; as partes usam Modelo (seção 5) |
| Fonologia e ortografia (6 partes) | nenhuma | seção 3.3 |

## 5. Modelo PISM I por subcapítulo e cobertura das partes

Todas as 215 Modelo PISM I estão em `modelos/pism1/portugues/` e no banco (fonte "Modelo PISM I", mesmo gabarito e nível); nenhuma revisada, nenhuma gêmea. "Ressalva" = válida, mas depende de uma decisão do dono (seção 8).

| Subcapítulo dos slides | Partes | Modelo PISM I válidas (obj./disc.) | Ressalva | Sobras oficiais | Se faltar (lote próximo, com nota) | Cobre 2 a 4 por parte? |
|---|--:|---|--:|--:|---|---|
| Gêneros textuais | 2 | 25 (18/7) | — | 2 | — | sim |
| Tipologia textual | 1 | 10 (7/3) | — | 4 | — | sim |
| Coesão e coerência | 1 | 9 (7/2) | — | 1 | — | sim |
| Inferências e implícitos | 1 | 10 (10/**0**) | — | 10 | — | sim (sem discursiva Modelo; as oficiais cobrem) |
| Figuras de linguagem | 1 | 10 (7/3) | — | 2 | — | sim |
| Variação linguística | 1 | 30 (21/9) | — | 4 | — | sim |
| Funções da linguagem | 1 | 10 (7/3) | 10 | 1 | — | sim, se a parte ficar |
| Argumentação | 1 | 8 (5/3) | — | 1 | — | sim |
| Acentuação gráfica | 2 | **0** | — | 0 | Modelo IF (15; 3 já nos slides do IF) | só com lote próximo |
| Ortografia | 1 | **0** | — | 0 | Modelo IF (10; 2 nos slides do IF), Modelo PISM III (10) | só com lote próximo |
| Hífen | 1 | **0** | — | 0 | **nenhum lote em pasta nenhuma** | **não** |
| Crase | 1 | **0** | — | 0 | Modelo IF (10; 2 nos slides do IF) | só com lote próximo |
| Fonologia | 1 | **0** | — | 0 | só Modelo CMJF do 6º ano (30) | fraco (nível do 6º ano) |
| Pronomes | 2 | 10 (7/3) | — | 0 | — | sim (5 por parte) |
| Semântica | 2 | **0** | — | 0 | Modelo PISM II (10), Modelo PISM III (25), Modelo IF (10; 1 nos slides do IF) | só com lote próximo |
| Estilística | 1 | 10 (7/3): discurso 7, recursos expressivos 3 | 3 | 0 | e as 5 de citação e paráfrase do lote de Intertextualidade | sim |
| Redação | 1 | 10 (7/3) | 1 | 2 | — | sim |

**Fora dos slides do PISM I: 68 Modelo PISM I** (códigos na seção 6): o lote inteiro de Verbos (30, Mód. II), de Estrutura e formação de palavras (10, Mód. II), de Pontuação (10, Mód. II) e de Classes de palavras (5 de Preposição, Mód. II; 5 de Artigo, nenhum); 5 do lote de Intertextualidade (alusão, epígrafe, paródia: hab. 23, Mód. II); a de conectivos do lote de Coesão (Mód. II); as 2 de estratégias de persuasão do lote de Argumentação (Mód. III). Os próprios cabeçalhos desses lotes dizem que a teoria deles "foi para o PISM II".

**Onde faltam Modelo:**
- **Semântica:** 2 partes no cronograma, 3 oficiais (todas de 2027, no bloco do capítulo 6) e nenhuma Modelo PISM I. O lote próximo melhor é o Modelo PISM II (10; evitar as 3 de Campo semântico, que é Mód. II) e, depois, o Modelo PISM III (25).
- **Fonologia e ortografia (6 partes):** nenhuma Modelo PISM I; Hífen sem lote em lugar nenhum (seção 3.3).
- **Inferências e implícitos:** o lote não tem discursiva, embora 7 das 25 oficiais válidas sejam discursivas.

## 6. Códigos a evitar nos slides do PISM I de Português

- **Gêmeas PISM I (14):** POR-3136 a POR-3149 (gêmeas de POR-3112 a POR-3118).
- **Oficiais fora (8):** POR-0086, 0091, 0075, 0065, 0067, 0068, 0069, 0055 (seção 3.1; as 7 do Mód. II servem aos slides do PISM II).
- **Modelo PISM I fora (68):**
  - Verbos (Mód. II): POR-0868 a POR-0897 (30);
  - Estrutura e formação de palavras (Mód. II): POR-1498 a POR-1507 (10);
  - Pontuação (Mód. II): POR-1388 a POR-1397 (10);
  - Classes de palavras, Preposição (Mód. II): POR-1359, 1360, 1362, 1364, 1366; Artigo (nenhum): POR-1358, 1361, 1363, 1365, 1367;
  - Intertextualidade, alusão, epígrafe e paródia (Mód. II): POR-1508, 1511, 1515, 1516, 1517;
  - Coesão, conectivos (Mód. II): POR-1176;
  - Argumentação, estratégias de persuasão (Mód. III): POR-1382, 1383.
- **Já usados em outros slides:** nenhum código do PISM I (oficial, Modelo ou gêmea). Os 158 POR- dos slides (`quarks-aulas/aulas/` e `quarks-gestao/slides/`) são do IF: 94 oficiais do IF Sudeste, 61 Modelo IF e 3 Modelo PISM III (POR-1618, 1621, 1623). Se usar lote próximo do IF, evitar os que já estão lá: POR-0709 (Semântica), POR-1073, 3102, 3104 (Acentuação), POR-1441, 1443 (Ortografia), POR-1448, 1451 (Crase).
- **Reservados para os blocos (49):** os da seção 4; as partes usam só as 27 sobras e as Modelo.

## 7. Falhas encontradas (não corrigidas: estudo só de leitura)

1. **Classificação de 8 oficiais válidas em subcapítulo que o plano põe no Módulo II** (o filtro por subcapítulo as tira da apostila e dos slides do PISM I). Correção proposta (no banco e no cérebro, pela rota de correção, com ordem do dono):
   - POR-0106 e POR-0039: Verbos › Tempos e modos → **Tipologia textual › Injunção** (cobram o valor do imperativo no gênero, hab. 1 e 7);
   - POR-0031: Estrutura e formação › Derivação → **Inferências e implícitos › Intenção do autor** (o enunciado dá o sentido do sufixo; cobra a leitura);
   - POR-0001: Pontuação › Aspas, parênteses e travessão → **Gêneros textuais › Notícia e reportagem** (aspas, pergunta do subtítulo e discurso direto na notícia; hab. 4 e 15);
   - POR-0034: Intertextualidade › Paródia e paráfrase → **Redação › Resumo** (paráfrase como síntese; hab. 17 e 12);
   - POR-3113: Intertextualidade › Citação e alusão → **Estilística › Discurso direto, indireto e indireto livre** (função da citação; hab. 12 e 4);
   - POR-0012 e POR-0018: Estilística › Recursos expressivos: depende da decisão 2 (seção 8).
2. **As 8 fora não têm marca no banco.** Proposta: a etiqueta "fora do edital do PISM I" (como a Literatura do PISM III ganhou em 24/11/2026) em POR-0086, 0091, 0075, 0065, 0067, 0068, 0069, 0055, para o filtro "PISM I" não levá-las a listas e simulados do Módulo I.
3. **68 Modelo PISM I com assunto de outro módulo** (seção 6). Proposta: mudar a fonte para "Modelo PISM II" (as 61 do Mód. II; as 2 de persuasão para "Modelo PISM III") ou etiquetar "fora do edital do PISM I"; as 5 de Artigo, só etiquetar. Os lotes de Verbos, Classes, Estrutura e Pontuação foram feitos para as oficiais antigas (2017 a 2022) e o cabeçalho de cada um já avisa que a teoria é do PISM II.
4. **A apostila do PISM I não ensina o que 8 oficiais válidas cobram:**
   - o **valor do imperativo** (ordem, pedido, conselho, sugestão, instrução) cai em POR-0106, 0064, 0039, 0030 (item 5), 0026 e 0020; a apostila só diz que o imperativo é a marca da injunção (`cap01`, Tipologia textual, Injunção) e que o anúncio o usa para persuadir. Proposta: um parágrafo e um exemplo no bloco "Injunção".
   - **recursos expressivos** (o diminutivo pejorativo, POR-0012; o recurso gráfico "Ab(dias)", POR-0018; o valor afetivo e irônico de palavras): o `plano.md` diz "Recursos expressivos: Módulo II", mas a **hab. 18 do Módulo I** cita "outros recursos linguísticos expressivos". Proposta: corrigir o mapa do plano e acrescentar um bloco curto em Estilística (ou em Figuras de linguagem), conforme a decisão 2.
5. **`apostilas/pism1/portugues/plano.md` desatualizado:** "Questões do banco consultadas: nenhuma (o dono não enviou)" e o plano "não aprovado pelo dono" (12/10/2026); os cabeçalhos dos lotes contam "26 em 11 anos" para Inferências (hoje 28 em 12, com 2027). Proposta: registrar este estudo no plano e atualizar as contagens quando os lotes forem mexidos.
6. **2027 com gabarito preliminar sem pendência aberta:** o commit ce1500639 do cérebro (09/12/2026) gravou o PISM I, II e III de 2027 "com gabarito preliminar", mas `pendencias.md` não tem item para conferir o gabarito definitivo depois dos recursos, e as questões (POR-3112 a 3118) não têm etiqueta. Proposta: uma pendência na seção 6c e a etiqueta "gabarito preliminar" até a conferência.
7. **Modelo que faltam:** nenhum lote Modelo PISM I de Semântica (3 oficiais de 2027 e 2 partes no cronograma) nem de Fonologia e ortografia; nenhum lote de Hífen em pasta nenhuma; o lote de Inferências e implícitos não tem discursiva. Proposta: se o dono quiser, um lote de Semântica (10) e um de discursivas de Inferências; Fonologia e ortografia só depois da decisão 3.
8. **Erros de digitação** que não mudam a resposta: POR-0006 ("Iinteligência" na D; "demostrando" na B e na D) e POR-3112/3113 ("https:cnnbrasil" na fonte). Proposta: conferir no PDF da prova; se for da transcrição, corrigir no cérebro e no banco; se for da prova, manter com "[sic]".
9. **Fora do PISM I, mas achado na consulta:** a rota de repetidas mostra **4 grupos de questões iguais no PISM III 2017** (POR-0250 = 0255, Ortografia; 0251 = 0256, Argumentação; 0252 = 0257, Estilística; 0253 = 0258, Intertextualidade), com chaves de importação "lp-aN" e "lp-h-aN" (provavelmente duas versões do caderno). Proposta: conferir na prova se são de fato duas questões iguais em cadernos diferentes; se forem, apagar uma cópia de cada par (rota `apagar-repetidas`, com ordem do dono) ou etiquetar.

Nenhuma questão sem código, nenhum texto quebrado (cérebro e banco iguais nas 84), nenhuma figura faltando.

## 8. Decisões do dono (cada uma com recomendação)

❌ 1. **As 8 oficiais fora** (POR-0086, 0091, 0075, 0065, 0068, 0069, 0055 para o PISM II; POR-0067 em nenhum).
   **Recomendação:** tirar dos slides do PISM I, etiquetar no banco e guardar as 7 para os slides do PISM II (Verbos, Preposição, Coesão sequencial, Pontuação).

❌ 2. **Os 7 casos de fronteira** (seção 3.2), em especial **Recursos expressivos**: a hab. 18 do Módulo I cita "outros recursos linguísticos expressivos", e o plano os pôs no Módulo II.
   **Recomendação:** POR-0091, 0055, 0069, 0075 e 0067 fora; POR-0012 e 0018 dentro, e corrigir o mapa do plano do PISM I.

❌ 3. **Gramática normativa (Fonologia e ortografia, 6 partes no cronograma):** nenhuma oficial do PISM I, nenhuma Modelo PISM I, Hífen sem lote; a decisão de 12/10/2026 a incluiu, e a regra de 12/12/2026 manda seguir só o edital.
   **Sem recomendação (pedido do dono):** as duas saídas estão na seção 3.3.

❌ 4. **Funções da linguagem:** o edital não cita as funções; o plano as pôs "a conferir", como apoio às hab. 1 e 6. Há 1 parte no cronograma, 2 oficiais válidas pela habilidade (POR-0105 no bloco de Morfologia; POR-0020 na parte) e 10 Modelo.
   **Recomendação:** manter a parte, curta, ligada ao efeito sobre o leitor (é o que as oficiais cobram).

❌ 5. **Bloco de Morfologia feito de questões de pronome** que o banco classifica em Coesão e em Funções (POR-0104, 0105, 0032, 0041, com a POR-0077).
   **Recomendação:** aceitar; sem ele, Morfologia fica sem bloco e as partes de Pronomes sem oficial.

❌ 6. **Semântica sem Modelo PISM I** (2 partes).
   **Recomendação:** usar Modelo PISM II de Semântica (sem as 3 de Campo semântico) e, se faltar, Modelo PISM III, com nota de lote próximo; depois, um lote Modelo PISM I próprio.

❌ 7. **Modelo com ressalva** (19): as 5 de citação, paráfrase e plágio do lote de Intertextualidade (POR-1509, 1510, 1512, 1513, 1514), as 3 de recursos expressivos de Estilística (POR-1235, 1240, 1242), a de reescrita de Redação (POR-1227) e as 10 de Funções.
   **Recomendação:** usar as de citação e paráfrase em Estilística e Redação (hab. 4, 12, 17); as outras conforme as decisões 2 e 4.

❌ 8. **Gabarito preliminar de 2027** (7 questões, nos blocos 1.1 e 6).
   **Recomendação:** fazer esses dois blocos por último e só gravar depois de conferir o gabarito definitivo; abrir a pendência (seção 7, item 6).

❌ 9. **Gabaritos discutíveis** (POR-0104, 0105, 0066, 3113).
   **Recomendação:** usar com o gabarito oficial e a nota da seção 3.4 na resolução do professor.

❌ 10. **Passar os blocos para o `cronograma.json`** (campo `questoes`) e criar a seção de Português em `planejamento/questoes-pism1.md`.
   **Recomendação:** depois das decisões 1 a 4, quando a lista de partes ficar fechada.
