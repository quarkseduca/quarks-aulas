# Slides de Literatura do PISM II · estudo antes de criar (12/12/2026)

Estudo feito para a sessão principal criar os slides logo depois, no molde da Literatura do PISM I (`planejamento/estudo-pism1-literatura/` e `aulas/literatura/pism1/`). Base: a regra do dono de 12/12/2026 ("Insira somente aquilo que está no edital mais recente. O que já foi de um PISM e hoje é de outro, coloque no outro. Se não está em nenhum edital, não coloque em lugar nenhum") e as decisões da sessão principal (`DECISOES.md` da pasta de rascunho `lit2`), já aplicadas no cérebro no commit 9e5071e7. **Nenhuma parte foi criada, o `cronograma.json` não foi mudado, nada foi gravado no cérebro nem no sistema.**

Nesta pasta:
- `estudo-questoes.md`: as 86 oficiais (situação de cada uma), raio-x, fora e descritores comuns, blocos, sobras, Modelo por subcapítulo, códigos a evitar, conferência com o PISM I e falhas encontradas;
- `cronograma-proposta.json`: o valor da chave `"pism2/literatura"`, no formato de `"pism1/literatura"`, para a sessão principal juntar;
- `scripts/questoes_pism2.py`, `scripts/modelos_pism2.py`, `scripts/cronograma_pism2.py`: conferem a classificação, os blocos (sem repetição) e as 302 Modelo, e geram o JSON (`python3 -I scripts/cronograma_pism2.py cronograma-proposta.json`).

## 1. Resumo

- **20 partes**: Romantismo 2, Realismo e Naturalismo 5, Modernismo 9, Literatura contemporânea 4. Cerca de 6 h 40.
- **7 blocos "Questões do PISM" com 40 oficiais**: Realismo e Naturalismo 2, Modernismo 4, Literatura contemporânea 1; Romantismo sem bloco. Cerca de 3 h. **Total: cerca de 9 h 40.**
- **Oficiais:** 56 válidas no Módulo II (40 nos blocos, 16 nas partes); 30 fora. **Modelo PISM II:** 148 válidas para os slides (mais 8 com ressalva).
- **Versão enxuta** (se o dono não quiser completar com o Portal): 15 partes (Poesia romântica 1, Realismo 3, Naturalismo 1, Primeira fase 2, Segunda fase 3, Terceira fase 3, Poesia contemporânea 1, Literatura indígena 1), com os mesmos 7 blocos.

## 2. Regras que valem aqui
- Questões: oficiais ou Modelo do banco do curso (na falta, de lote próximo, com nota), código na nota; gêmeas nunca; sem repetir questão entre partes e blocos; blocos no fim de cada capítulo, uma questão por tela (dono, 02/11 e 05/12/2026).
- Conteúdo da apostila do curso (`quarks-cerebro/apostilas/pism2/literatura/`, 17 blocos depois de 12/12/2026), completado pela Teoria do Portal do PISM II revisada (`apostilas/pism2/literatura/portal/`), como as partes do PISM I fizeram ("completada pela Teoria do Portal revisada pelo dono", comentário "Fonte" de cada parte).
- Escola literária só como contexto do eixo; autor de outro módulo só como exemplo de forma, nunca como assunto (plano do PISM II, 12/12/2026).
- Sem "aula" nos slides; capa "Realismo · Parte 1 de 4" com o título da parte no `h1`; subcapítulo de parte única leva o nome do capítulo na capa e o do subcapítulo no `h1`.
- Molde: o da Literatura do PISM I (`aulas/literatura/pism1/versificacao-1.html` e o bloco de estilo copiado em todas as partes; pílula escura, marca-texto creme; cor `[data-disc="literatura"]` já está no `motor/aula.css`).

## 3. Edital do Módulo II × apostila × Portal × provas

| Eixo do Módulo II (COPESE, 05/2025) | Apostila do PISM II (12/12/2026) | Teoria do Portal | Oficiais válidas |
|---|---|---|--:|
| O romance realista em Portugal e no Brasil (Machado, Eça) | 7.1 Realismo (4 blocos, 1.421 pal.); 7.2 Naturalismo (2 blocos, 642 pal.: só Aluísio Azevedo) | lit07 (10 blocos); lit06 "O romance como laboratório" e "Aluísio Azevedo e O cortiço" | 15 |
| Experiências de realidade e formas de sensibilidade em contos de autoras brasileiras (Clarice, Lygia) | 10.4 Terceira fase (3 blocos, 942 pal.) | lit08 (Clarice, 7 blocos), lit09 (Lygia, 6) | 7 |
| Ruptura, subjetividade e memória na poesia modernista em diálogo com a produção contemporânea (Bandeira, Drummond) | 10.1 Primeira fase (ruptura e Bandeira, 696 pal.); 10.2 Segunda fase (3 blocos, 902 pal.); 11.1 Poesia contemporânea (1 bloco, 516 pal.) | lit10 (4), lit11 (10), lit12 (6) | 3 + 20 + 5 |
| Representações dos povos indígenas na poesia brasileira (Gonçalves Dias, Eliane Potiguara) | 6.1 Poesia romântica (1 bloco, 569 pal.); 11.4 Literatura indígena (1 bloco, 537 pal.) | lit13 (5 blocos e o resumo, depois do corte), lit14 (5) | 2 + 4 |
| Descritores comuns (gêneros, narrativa, recursos da poesia, figuras, intertextualidade, texto e contexto) | Teoria literária fica no PISM I | lit01 a lit06 | (dentro dos eixos) |
| Autores sugeridos ("Obras indicadas", capítulo 12 reservado) | reservado | lit15 | — |

**Ordem:** não existe ordem do acompanhamento para Literatura (`apostilas/ae/pism2/` só tem Física, Matemática e Química). Segue a apostila do curso: **6 Romantismo → 7 Realismo e Naturalismo → 10 Modernismo (10.1, 10.2, 10.4) → 11 Literatura contemporânea (11.1, 11.4)**, os números da lista do sistema.

**Sem capítulo de Teoria literária:** os descritores comuns já têm 11 partes nos slides do PISM I. No PISM II eles entram dentro dos eixos (narrador em Machado, figura em Eça, rima em Quintana, intertextualidade em 11.1). Ver dúvida 1.

## 4. As partes

Cada parte com cerca de 20 minutos (16 a 19 telas: capa, 9 a 12 de teoria, 1 a 3 de leitura, 2 a 3 questões, "A seguir"). Colunas: o que a apostila já tem; o que falta e o bloco do Portal que completa; questões (oficial de sobra e Modelo sugeridas); figura animada com sentido (regra de 01/11/2026). Blocos do Portal marcados com † estão **aguardando revisão** desde 12/12/2026 (`pendencias.md`).

### Capítulo 6 · Romantismo

**Poesia romântica · Parte 1 de 2: "Canção do exílio" e o guerreiro idealizado** (`poesia-romantica`)
- Tópicos: O Romantismo e a nação; "Canção do exílio": a pátria pela distância; "I-Juca-Pirama" e o guerreiro idealizado.
- Apostila: "Primeira geração: Gonçalves Dias" (1822 e o projeto nacional, 1836, "Canção do exílio" lá × aqui em redondilha maior, "I-Juca-Pirama", atenção "O indígena idealizado", fundamental).
- Falta e Portal: o enredo inteiro de "I-Juca-Pirama" (o pedido pelo pai cego, a redondilha menor do canto de morte) → lit13 "I-Juca-Pirama, o guerreiro tupi" e "Canção do exílio e a pátria"; o contexto em lit13 "Romantismo e o projeto de nação"†.
- Questões: Modelo LIT-0473 ("Canção do exílio"), LIT-0478 ("I-Juca-Pirama": o pedido), LIT-0479 (redondilha menor e ritmo).
- Figura: escansão animada dos dois metros (reusar `li-escansao` e `li-ritmo` do PISM I): "Mi-nha-ter-ra-tem-pal-mei-ras" (7) × "Sou-fi-lho-das-sel-vas" (5), com a tônica acendendo; o eixo lá × cá com as palavras da canção passando para o lado de lá.

**Poesia romântica · Parte 2 de 2: o indígena que lamenta e a mulher indígena**
- Tópicos: O indígena que lamenta a perda; A mulher indígena na poesia; Quem fala e quem fica em silêncio.
- Apostila: só a atenção "O indígena idealizado" e a dica "Como o PISM cobra" (quem fala e de que lugar).
- Falta e Portal: **tudo o que a prova cobra deste eixo**: "O canto do Piaga", "Deprecação" (2023), "Leito de folhas verdes", "Marabá" (2025) → lit13 "O indígena que lamenta a perda" (com o quadro das marcas de ponto de vista) e "A mulher indígena na poesia"†.
- Questões: oficiais LIT-0113 e LIT-0114 ("Deprecação", 2023, discursivas, mesmo texto); Modelo LIT-0481 (a "selva sem folhas" são as caravelas) ou LIT-0475 ("Leito de folhas verdes").
- Figura: a "selva" de troncos sem folhas e asas brancas que, devagar, vira caravela (a metáfora do olhar de quem nunca viu um navio); linha ontem × hoje que se apaga (a história como perda).

### Capítulo 7 · Realismo e Naturalismo

**Realismo · Parte 1 de 4: do sonho à análise** (`realismo`)
- Tópicos: Do sonho à análise; Ciência e determinismo; Romantismo × Realismo; Os marcos em Portugal e no Brasil.
- Apostila: "Do sonho à análise" (Madame Bovary, contexto, marcas, Questão Coimbrã, Cassino, 1881, tabela Romantismo × Realismo, fundamental).
- Falta e Portal: pouco; lit07 "Do sonho à análise" e "Marcos e Naturalismo" para os marcos.
- Questões: Modelo LIT-0418 (abertura de *O primo Basílio*), LIT-0848 (abertura de *Os Maias*), LIT-1172 (Conferências do Casino).
- Figura: balança idealização × análise que pende; linha do tempo 1857 (*Madame Bovary*), 1865, 1871, 1881, 1888, 1889 acendendo em ordem.

**Realismo · Parte 2 de 4: Machado e o defunto autor**
- Tópicos: Machado e o defunto autor; Ironia, digressão e metalinguagem; "Das negativas" e o pessimismo.
- Apostila: "Machado de Assis" (o defunto autor, o trecho "Das negativas", ironia, metalinguagem, digressões).
- Falta e Portal: os capítulos que a prova usa (o emplasto, o óbito, o almocreve) e a ironia como método → lit07 "Machado e o defunto autor" e "A ironia em Machado".
- Questões: oficiais LIT-0177 e LIT-0178 ("O almocreve", 2019, discursivas); Modelo LIT-1158 ("defunto autor" × "autor defunto").
- Figura: a linha da vida contada de trás para a frente (começa no óbito e volta ao nascimento) e a digressão como desvio que sai da linha e volta.

**Realismo · Parte 3 de 4: crítica social, *Dom Casmurro* e os contos**
- Tópicos: A crítica social em Machado; *Dom Casmurro* e o narrador não confiável; Os contos de Machado.
- Apostila: *Dom Casmurro* (Bento, Capitu, José Dias, "atar as duas pontas da vida"), atenção "Narrador não confiável", os contos ("O alienista", "A cartomante", "Pai contra mãe").
- Falta e Portal: D. Plácida, Prudêncio e a exploração dos mais fracos (LIT-0170, 0171, 0014) → lit07 "A crítica social em Machado", "Dom Casmurro e a dúvida", "Quincas Borba e os contos".
- Questões: oficiais LIT-0170 e LIT-0171 ("D. Plácida", 2020, discursivas); Modelo LIT-0421 ("olhos de ressaca") ou LIT-0423 (*O alienista*).
- Figura: a mesma cena em duas lentes (o que Bento diz × o que o texto garante); as "duas pontas da vida" que não se atam.

**Realismo · Parte 4 de 4: Eça e Machado lado a lado**
- Tópicos: Eça de Queirós; Os contos e *A cidade e as serras*; Eça e Machado lado a lado.
- Apostila: "Eça de Queirós" (*O primo Basílio* e a primeira frase, *O crime do padre Amaro*, *Os Maias*, a crítica de Machado) e "Realismo em Portugal e no Brasil" (tabela Eça × Machado, dica).
- Falta e Portal: **os contos de Eça que caíram** ("Civilização", 2026; "Singularidades de uma rapariga loura", 2027): "Civilização" está em lit07 "Eça, a cidade e as serras"; **"Singularidades" não está nem na apostila nem no Portal** (descrever a partir da prova de 2027, ver dúvida 4); comparação em lit07 "Machado e Eça lado a lado".
- Questões: Modelo LIT-0424 (Luísa e a Dama das Camélias), LIT-0853 (Juliana), LIT-1161 (afirmativas Machado × Eça). As oficiais de Eça estão todas no bloco 2.
- Figura: a "câmera" de Eça (zoom no cuco, na hora, na sala) × o narrador de Machado que se vira para o leitor; a tabela Eça × Machado acendendo linha por linha.

**Naturalismo** (`naturalismo`, parte única)
- Tópicos: O romance como laboratório; Aluísio Azevedo e *O cortiço*; O que o romance denuncia e o que reproduz.
- Apostila: os 2 blocos (Zola, determinismo, marcas, atenção "Naturalismo é Realismo radical", as teorias raciais; *O mulato*; *O cortiço*: o cortiço que acorda, João Romão, Bertoleza, Jerônimo, a ironia final).
- Falta e Portal: pouco; lit06 "Aluísio Azevedo e O cortiço" para a leitura crítica. Raul Pompeia e Adolfo Caminha saíram (não citar).
- Questões: Modelo LIT-1119 (o coletivo como personagem), LIT-1120 ("larvas no esterco": o que o texto reproduz), LIT-1133 (disc., "o sangue explica").
- Figura: o cortiço que acorda (portas e janelas abrindo em fila, como olhos); Jerônimo entrando no meio e mudando de cor aos poucos (o meio que molda).

### Capítulo 10 · Modernismo

**Primeira fase · Parte 1 de 2: a ruptura** (`primeira-fase`)
- Tópicos: A ruptura modernista; Bandeira contra os parnasianos: "Os sapos" e "Poética".
- Apostila: "A ruptura modernista" (1922, a Semana como marco, marcas, fundamental) e o começo de "Manuel Bandeira" ("Os sapos", "Poética").
- Falta e Portal: lit10 "A ruptura modernista", **sem** o parágrafo do Verde-Amarelo, da Antropofagia e de Ronald de Carvalho (Módulo III). Oswald e Mário não entram nem como exemplo (foram para o PISM III).
- Questões: Modelo LIT-1165 ("Os sapos": sátira aos parnasianos), LIT-0625 ("Irene no céu": coloquialismo) ou LIT-1168 (afirmativas).
- Figura: a grade da métrica (sílabas contadas, rima marcada) que se solta e vira verso livre; o soneto de forma fixa que se desmonta.

**Primeira fase · Parte 2 de 2: Bandeira, subjetividade e memória**
- Tópicos: Bandeira: doença, morte e humor; O cotidiano e o olhar para o outro; Memória e infância.
- Apostila: "Pneumotórax", "Pasárgada", "Evocação do Recife", "Profundamente".
- Falta e Portal: **os poemas que caíram**: "Momento num café" (2021), "Irene no céu" (2024), "O cacto" (2026, na LIT-0049), "O bicho" (2027, na LIT-1205) → lit10 "Vida, morte e cotidiano" e "Memória e o olhar para o outro"†; "O bicho" não está no Portal.
- Questões: oficial LIT-0080 ("Irene no céu", 2024 q03); Modelo LIT-0626 ("Pneumotórax") e LIT-0630 (disc.).
- Figura: "Momento num café": dois movimentos lado a lado, os chapéus tirados depressa e "maquinalmente" × o gesto "largo e demorado"; "Profundamente": a noite de São João cheia de vozes e, depois, os lugares vazios.

**Segunda fase (poesia) · Parte 1 de 4: a poesia de 30 e o eu gauche** (`segunda-fase-poesia`)
- Tópicos: A poesia de 30; Drummond, o eu gauche; "No meio do caminho".
- Apostila: "A poesia de 30" (contexto, marcas) e o começo de "Carlos Drummond de Andrade" ("Poema de sete faces", gauche, "No meio do caminho").
- Falta e Portal: a leitura das estrofes do "Poema de sete faces" (2022 inteira) → lit11 "Drummond, o eu gauche", "Lendo o Poema de sete faces", "As fases da obra".
- Questões: Modelo LIT-0321 ("No meio do caminho": repetição e inversão), LIT-0331 (do gauche ao sentimento do mundo).
- Figura: o quiasmo de "No meio do caminho" (os versos que se repetem invertidos, com a pedra no meio); o anjo torto que aponta o caminho gauche.

**Segunda fase (poesia) · Parte 2 de 4: o sentimento do mundo**
- Tópicos: O sentimento do mundo; A ironia que denuncia; Drummond e o consumo.
- Apostila: um parágrafo (*Sentimento do mundo*, *A rosa do povo*, "A flor e a náusea") e a atenção "Gauche não é só tímido".
- Falta e Portal: "Mãos dadas", "A morte do leiteiro", "Eu, etiqueta" (2016 a 2018) → lit11 "O sentimento do mundo", "A ironia que denuncia", "Drummond e o consumo".
- Questões: oficiais LIT-0221 e LIT-0222 ("A morte do leiteiro", 2016; a 0222 compara com Castro Alves, só como contraste); Modelo LIT-0327 ("A flor e a náusea").
- Figura: o círculo do "eu" que se abre até o "mundo"; em "Eu, etiqueta", as marcas que vão cobrindo a silhueta até não sobrar o nome.

**Segunda fase (poesia) · Parte 3 de 4: memória e Itabira**
- Tópicos: Memória e Itabira; A cidade e a serra que somem.
- Apostila: um parágrafo ("Confidência do itabirano", *Boitempo*) e o fundamental "Eu, mundo e memória".
- Falta e Portal: "Confidência do itabirano", "Infância", "A montanha pulverizada" (2026), "Ausência" (2020) → lit11 "Memória e Itabira".
- Questões: Modelo LIT-0318 e LIT-0320 ("Confidência do itabirano"), LIT-1176 (disc., Obras indicadas).
- Figura: a serra de Itabira que vai sendo pulverizada camada por camada (o tema de "A montanha pulverizada"), enquanto o retrato na parede fica.

**Segunda fase (poesia) · Parte 4 de 4: Cecília, Vinicius, Murilo e Quintana**
- Tópicos: Cecília Meireles; Vinicius de Moraes; Murilo Mendes e Mario Quintana.
- Apostila: "Cecília, Vinicius e Murilo" (fugacidade, *Romanceiro*, soneto renovado, Murilo de Juiz de Fora, atenção "Volta da forma não é Parnasianismo").
- Falta e Portal: **Mario Quintana** (2023, duas questões) → lit11 "Cecília e Vinicius" e "Murilo Mendes e Mario Quintana".
- Questões: oficiais LIT-0108 e LIT-0109 (Quintana, 2023) e LIT-0110 (Murilo, 2023); Modelo, se sobrar tempo, LIT-0338 ("Soneto de fidelidade").
- Figura: o esquema de rimas do soneto de Vinicius (reusar `li-soneto`); rima rica × rima pobre com as classes de palavra em cores (a pergunta da LIT-0108).

**Terceira fase · Parte 1 de 3: para dentro da linguagem** (`terceira-fase`)
- Tópicos: Para dentro da linguagem; Epifania e fluxo de consciência; Clarice: o conto "Amor".
- Apostila: "Para dentro da linguagem" (definições de epifania e fluxo de consciência) e "Clarice Lispector" ("Amor": Ana, o cego, os ovos, o Jardim Botânico).
- Falta e Portal: lit08 "Para dentro da linguagem", "Clarice Lispector", "Epifania passo a passo".
- Questões: Modelo LIT-0663 ("Tentação": vida interior), LIT-0666 (Sant'Anna e o instante da revelação), LIT-1162.
- Figura: a curva da epifania: rotina plana, o tranco do bonde (os ovos quebram), o pico da percepção e a volta a uma rotina que já não é a mesma.

**Terceira fase · Parte 2 de 3: a mulher, a casa e Macabéa**
- Tópicos: A mulher, a casa e a rotina; *A hora da estrela* e Macabéa; Como achar a epifania na prova.
- Apostila: um parágrafo sobre *A hora da estrela* (Macabéa, Rodrigo S. M.).
- Falta e Portal: lit08 "Macabéa e a experiência interior", "A mulher, a casa e a rotina", "Fluxo de consciência e narrador", "Como achar a epifania na prova" (a Beauvoir da LIT-0061 e a Rádio Relógio de 2027).
- Questões: oficial LIT-0034 (PISM I 2022, Sant'Anna sobre Clarice, disc.); Modelo LIT-0668 ("Amor" × "Tentação") e LIT-0731 (*A maçã no escuro*).
- Figura: duas vozes em *A hora da estrela* (o narrador que escreve e a personagem que mal fala), em faixas separadas que se cruzam.

**Terceira fase · Parte 3 de 3: Lygia Fagundes Telles**
- Tópicos: Lygia e o cotidiano que assusta; O insólito e o final aberto; Clarice e Lygia lado a lado.
- Apostila: "Lygia Fagundes Telles" ("Venha ver o pôr do sol", "Antes do baile verde", "As formigas", "Seminário dos ratos", atenção "Clarice não é Lygia", dica).
- Falta e Portal: "A caçada" (2026) só aparece em lit15 → lit09 "Venha ver o pôr do sol", "O insólito e o fantástico", "Família, mulher e memória", "Clarice e Lygia lado a lado"; uma linha sobre "A caçada" a partir da prova.
- Questões: Modelo LIT-1100 (a ironia do título "Venha ver o pôr do sol"), LIT-1102 ("As formigas"), LIT-0670 (disc., "A caçada": caçador ou caça).
- Figura: a curva de tensão que sobe até o clímax e não fecha (final aberto); em "A caçada", as setas de caçador e caça que se invertem.

### Capítulo 11 · Literatura contemporânea

**Poesia contemporânea · Parte 1 de 2: as três chaves hoje** (`poesia-contemporanea`)
- Tópicos: Ruptura, subjetividade e memória hoje; Homenagem, paródia ou resposta.
- Apostila: o bloco inteiro (as três perguntas, Adélia × Drummond, Leminski, canção e slam, fundamental, dica).
- Falta e Portal: lit12 "Modernismo e poesia de hoje" e "Homenagem, paródia ou resposta".
- Questões: Modelo LIT-0686 (Drummond × Adélia); lote próximo, com nota, LIT-0385 (Gullar lê Drummond, Modelo PISM I).
- Figura: as três chaves como filtros sobre o mesmo poema; o anjo torto de Drummond que vira o anjo de Adélia (a resposta de um texto ao outro, `li-cena`).

**Poesia contemporânea · Parte 2 de 2: a canção, o slam e a denúncia**
- Tópicos: O anjo torto na canção; Poema curto, canção e slam; Natureza, denúncia e memória.
- Apostila: só citados.
- Falta e Portal: Torquato Neto (2022), Cristiane Sobral × Bandeira (2024), Chico César × "O cacto" (2026), Solano Trindade × "O bicho" (2027) → lit12 "Anjos tortos na canção", "Poema curto, muro e rede", "Canção, rap e slam", "Natureza, denúncia e memória". Usar Oswald e a Tropicália só como origem citada, sem assunto (Módulo III).
- Questões: oficial LIT-0049 (2026, disc.); Modelo LIT-0689 (três anjos) e, com nota, LIT-0396 (lote próximo).
- Figura: a linha do tempo do anjo torto (Drummond 1930, Torquato 1972, Caetano 2021), cada retomada acendendo; a página que vira canção e depois palco de slam.

**Literatura indígena · Parte 1 de 2: de personagem a autor** (`literatura-indigena`)
- Tópicos: Quem fala pelo indígena; De personagem a autor; Eliane Potiguara.
- Apostila: "Poesia indígena contemporânea" (contexto 1970 a 2008, Eliane Potiguara, *Metade cara, metade máscara*, tabela indianismo × autoria indígena, atenção "Não existe o índio genérico").
- Falta e Portal: lit14 "Quem fala pelo indígena"†, "De personagem a autor", "Eliane Potiguara".
- Questões: Modelo LIT-0958 (Graça Graúna), LIT-0960 (Potiguara, "Eu não tenho minha aldeia"), LIT-1170.
- Figura: a seta de quem fala que se inverte (no indianismo, o autor não indígena fala pelo personagem; na poesia indígena, a voz sai do próprio povo).

**Literatura indígena · Parte 2 de 2: outras vozes e a comparação**
- Tópicos: Memória, terra e outras vozes; Indianismo e voz indígena lado a lado.
- Apostila: Graça Graúna e Márcia Kambeba citadas em um parágrafo; a tabela.
- Falta e Portal: "Índio eu não sou" (Kambeba, 2027) e a comparação "Marabá" × Potiguara (2025) → lit14 "Memória, terra e outras vozes" e "Comparar textos e releituras"†.
- Questões: oficiais LIT-1210 (2027, Kambeba, disc.) e LIT-0063 (2025, "Marabá" × Potiguara, disc.); Modelo LIT-0963 ("Marabá" × "Feitura de Tupã").
- Figura: a tabela indianismo × poesia indígena acendendo linha por linha (quem fala, tempo, o indígena, tom), com os dois poemas da questão encaixados.

## 5. Blocos "Questões do PISM"
Detalhes, telas de leitura e porquês em `estudo-questoes.md`, seção 4.
- **Realismo e Naturalismo · Questões do PISM · Parte 1 de 2:** LIT-0167, 0216, 0217, 0200, 0201, 0014 (1 discursiva).
- **Parte 2 de 2:** LIT-0043, 0044, 1208, 1209, 1211 (1 discursiva).
- **Modernismo · Questões do PISM · Parte 1 de 4:** LIT-0149, 0150, 0115, 0116, 0117 (0).
- **Parte 2 de 4:** LIT-0078, 0079, 0168, 0057, 0047, 0084 (1).
- **Parte 3 de 4:** LIT-0213, 0214, 0215, 0197, 0198, 0199 (0).
- **Parte 4 de 4:** LIT-0059, 0060, 0061, 1206, 1207, 0048 (1).
- **Literatura contemporânea · Questões do PISM** (arquivo único): LIT-0118, 0119, 0081, 1205, 0058, 0062 (1).
- Nomes de arquivo sugeridos (como no PISM I): `realismo-e-naturalismo-pism-1.html`, `modernismo-pism-1.html` a `-4`, `literatura-contemporanea-pism.html`; partes `poesia-romantica-1.html`, `realismo-1.html` a `-4`, `naturalismo.html`, `primeira-fase-1.html`, `segunda-fase-poesia-1.html` a `-4`, `terceira-fase-1.html` a `-3`, `poesia-contemporanea-1.html`, `literatura-indigena-1.html` e `-2`.

## 6. Direitos autorais
- **Domínio público (pode ir trecho e poema inteiro):** Gonçalves Dias, Machado de Assis, Eça de Queirós, Aluísio Azevedo.
- **Protegidos (só descritos ou citação curta, até 5 versos ou 2 frases, com a fonte; o texto como a prova trouxe só na tela da questão oficial):** Manuel Bandeira (†1968), Carlos Drummond de Andrade, Clarice Lispector, Lygia Fagundes Telles, Eliane Potiguara, Cecília Meireles, Vinicius de Moraes, Murilo Mendes, e também os que aparecem nas questões: Mario Quintana, Adélia Prado, Paulo Leminski, Torquato Neto, Caetano Veloso, Chico César, Cristiane Sobral, Solano Trindade, Ferreira Gullar, Ailton Krenak, Graça Graúna, Márcia Wayna Kambeba, Affonso Romano de Sant'Anna.
- Modelo com texto protegido: o texto vai como o banco tem, só na tela de leitura da questão (mesma regra das oficiais, porque o material só abre com login de professor).
- Nenhum retrato, capa de livro ou pintura; figuras em SVG que mostram o conteúdo.

## 7. Animações
- **Reusar o que o PISM I já tem:** o build lê os scripts pelo caminho relativo ao arquivo (`build.py`, linha 130; `verificar_tudo.py` só confere que o arquivo existe), então `"scripts": ["../pism1/animacoes-versificacao.js"]` dá `li-marca`, `li-escansao`, `li-ritmo`, `li-rimas`, `li-esquemas` e `li-soneto`, e `../pism1/animacoes-generos.js` dá `li-cena` (isto vira aquilo). Se a sessão preferir arquivos próprios, copiar com prefixo novo (`l2-`).
- **Novas, uma por assunto:** `animacoes-indianismo.js` (lá × cá, a selva que vira caravela, ontem × hoje), `animacoes-realismo.js` (linha da vida às avessas, digressão, duas lentes, câmera de Eça, balança), `animacoes-naturalismo.js` (o cortiço que acorda, o meio que molda), `animacoes-modernismo.js` (grade que se solta, quiasmo da pedra, eu que se abre ao mundo, serra pulverizada, rimas em cores), `animacoes-contos.js` (curva da epifania, duas vozes, curva de tensão aberta, caçador e caça), `animacoes-dialogo.js` (anjos tortos no tempo, seta de quem fala, tabela indianismo × voz indígena).
- Regras: só na tela aberta e depois da figura aparecer; lentas; nada na zona da câmera; `prefers-reduced-motion`; gravar um vídeo curto com Playwright antes de entregar.

## 8. Dúvidas para a sessão principal (com recomendação)
1. **Sem Teoria literária no PISM II.** Os descritores comuns estão nos 11 slides do PISM I e o pedido foi usar os capítulos 6, 7, 10 e 11. *Recomendo* assim; se o dono quiser revisão de Teoria literária no PISM II, os lotes Modelo de Gêneros, Elementos, Figuras etc. têm 22 questões com texto do Quarks prontas.
2. **20 ou 15 partes.** As 20 dependem do Portal para 9 partes (o que a prova cobra e a apostila só cita). *Recomendo* 20, completando com o Portal revisado, como o PISM I fez; os blocos marcados com † estão aguardando revisão desde hoje.
3. **8 oficiais sem etiqueta que proponho tirar** (LIT-0223, 0225, 0226, 0152, 0153, 0155, 0045, 0046) e o Pré-Modernismo esquecido nas etiquetas (estudo-questoes, seções 3 e 8). Nenhuma delas está nos blocos nem nas sobras.
4. **Contos de Eça e "O bicho" sem texto em lugar nenhum** ("Singularidades de uma rapariga loura", 2027; "O bicho", de Bandeira, 2027): a parte pode descrevê-los em uma linha a partir da prova, ou o cérebro ganha um parágrafo antes. *Recomendo* uma linha na parte e uma pendência para a apostila.
5. **Poesia contemporânea com 3 Modelo**: usar LIT-0385, 0396, 0401 (Modelo PISM I) como lote próximo, com nota.
6. **Gabarito de 2027** (LIT-1205 a 1209): conferir com o definitivo antes de gravar os blocos que as usam.

## 9. Falhas encontradas
Listadas em `estudo-questoes.md`, seção 8: Pré-Modernismo e 9 Modelo do Módulo III sem a etiqueta "fora do edital do PISM II"; 6 oficiais de outro módulo sem etiqueta; Portal do PISM II ainda com assunto de fora (lit10 parágrafo do Verde-Amarelo e Ronald de Carvalho; lit03 Parnasianismo e Simbolismo; lit05 vanguardas e Tropicália; lit06 Lima Barreto, *Vidas secas* e negritude); `portal/lit09/triagem.md` diz que não há oficial do PISM II de Lygia (há a LIT-0048); as Modelo de Lygia classificadas em "Autoria feminina e diversidade"; 3 Modelo PISM I que são assunto do Módulo II.
