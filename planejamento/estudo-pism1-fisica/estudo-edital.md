# Estudo · Edital × AE × apostila × slides · Física PISM I

Feito em 04/12/2026, só leitura (nada criado nem gravado nos repositórios).

Fontes lidas:
- Edital: `quarks-cerebro/apostilas/programas/fisica-pism.txt` (págs. 73–74, Módulo I) e `fisica.md` (resumo conferido em 12/10/2026). O PDF é o "Conteúdo Programático PISM/UFJF" (COPESE, 05/2025, "para os próximos triênios"). Os códigos `PISM1-F1` a `PISM1-F18` usados no banco são os descritores [1] a [18].
- Itens da trilha no sistema: `quarks-gestao/editais.json` (`pism1` › `Física`, pism1-fis-01 a 19). Os itens fis-20 (Movimento circular) e fis-21 (Força centrípeta) foram criados no sistema na gestão 25.30 (pendencias.md, Lote 9), mas **não estão na semente `editais.json`**.
- AE: `apostilas/ae/pism1/fisica/ordem.md` (26/10/2026) e os 26 `.md` de unidade. Cada unidade aponta para um subcapítulo da apostila do curso (linha `Teoria:`) e lista os blocos em "Dicas da teoria".
- Apostila do curso: `apostilas/pism1/fisica/cap01..cap06*.md` (refeita em 08/11/2026 a partir do livro de base) e `plano.md`. **Atenção:** a tabela de subcapítulos do `plano.md` está desatualizada: ainda fala de `cap05-estatica-e-hidrostatica.md` e de blocos antigos. Os `.md` dos capítulos são a verdade.
- Slides: `quarks-aulas/planejamento/cronograma.json` (`pism1/fisica`) e as partes prontas em `quarks-aulas/aulas/fisica/pism1/`.
- Frequência nas provas: `apostilas/raio-x-provas.md` (77 questões do PISM I de 2016 a 2026).

---

## 1. Edital do PISM I de Física, item por item

### Tópico estruturante 1: Movimento e equilíbrio
Objetos do conhecimento: grandezas escalares e vetoriais; descrição do movimento; movimento sob a ação da gravidade; forças; leis de Newton e aplicações; lei da gravitação universal; leis de Kepler; momento de uma força (torque); máquinas simples.

| Descritor | Texto do edital | Caiu (2016–26) | AE (ordem.md) | Apostila (cap/subcap › bloco) | cronograma.json (parte) | Situação |
|---|---|--:|---|---|---|---|
| [1] F1 | Reconhecer e utilizar grandezas escalares e vetoriais para descrever os movimentos | 9 | vetores | 1.3 Vetores (4 blocos, inclusive "Subtração de vetores e produto por um número"); 5.1 Resultante de um sistema de forças | vetores 1 e 2 (**prontas**) | ok |
| [2] F2 | Definir e utilizar velocidades e acelerações médias e **instantâneas** | 24 | conceitos-basicos | 2.1 › Velocidade média, **Velocidade instantânea e função horária**, Aceleração média; 2.7 › Gráfico posição × tempo (reta tangente) | conceitos-basicos 2 (velocidade média e aceleração média) | **lacuna no cronograma:** "Velocidade instantânea" não está em nenhum `top` (a teoria existe) |
| [3] F3 | Interpretar dados e fazer previsões para movimentos em uma ou duas dimensões | 24 | MU, MUV, queda-livre, gráficos, lançamentos, movimento-circular | 2.2 a 2.7 | MU 1–3, MUV 1–2, queda 1–2, gráficos 1, lançamentos 1–2, circular 1–2 | ok no conteúdo; partes subdimensionadas (ver item 2) |
| [4] F4 | Comparar a descrição do movimento feita por diferentes referenciais inerciais | 5 | conceitos-basicos + **velocidade-relativa (unidade própria)** | 2.1 › Referencial, Trajetória; 2.2 › **Velocidade relativa** e **Velocidade relativa e composição de movimentos** (acréscimo do dono, 26/10/2026) | MU parte 4 ("Velocidade relativa e composição de movimentos"), dentro do `sub` movimento-uniforme | ok no conteúdo; **divergência de divisão** (AE tem unidade separada; uma parte só para 1 854 palavras) |
| [5] F5 | Identificar diferentes tipos de forças | 11 | leis-de-newton, atrito, forca-elastica | 3.1 › Peso, Normal, Tração; 3.2 Atrito (inclusive **Resistência do ar e velocidade limite**); 3.3 Força elástica (inclusive **Dinamômetro**) | Newton 1–2, atrito 1, elástica 1 | lacunas no cronograma: Resistência do ar e Dinamômetro (a teoria existe) |
| [6] F6 | Aplicar as leis de Newton para interpretar fenômenos de equilíbrio e movimento de partículas | 24 | leis-de-newton a forca-centripeta; equilibrio-do-ponto-material | 3.1 a 3.5; 5.1 | Newton 1–2, plano 1, centrípeta 1–2, ponto material 1–2 | lacunas no cronograma: "Plano inclinado com polia" (3.4) e "Resultante de um sistema de forças" (5.1) |
| [7] F7 | Definir o peso de uma partícula e a aceleração da gravidade (g) | 10 | leis-de-newton (Peso e normal), queda-livre, gravitacao | 3.1 › Força peso; 2.4 › Queda livre; 3.6 › Campo gravitacional | Newton 1 ("Peso e normal"); queda 1; gravitação 2 | ok |
| [8] F8 | Usar as leis de Kepler para descrever **qualitativamente** planetas e satélites | 3 | gravitacao | 3.6 › Leis de Kepler; **Terceira lei de Kepler** (quantitativa, T²/R³) | gravitação 1 | ok; a 3ª lei com conta vai além do "qualitativo" (não é erro, mas pesa no tempo) |
| [9] F9 | Definir torque e usá-lo na interpretação de fenômenos mecânicos | 2 | equilibrio-do-corpo-extenso | 5.2 › Momento de uma força, **Binário**, Condições de equilíbrio, **Barras articuladas** | corpo extenso 1 | lacunas no cronograma: Binário e Barras articuladas |
| [10] F10 | Reconhecer os tipos de máquinas simples e suas aplicações | 3 | equilibrio-do-corpo-extenso (Alavancas, Máquinas simples) | 5.2 › Alavancas, Máquinas simples; 3.1 › Polias; 3.4 Plano inclinado | corpo extenso 2 e 3 | ok |
| [11] F11 | Analisar **qualitativamente** a lei da gravitação universal | 2 | gravitacao | 3.6 › Lei da gravitação universal, Campo gravitacional, Satélites e órbitas, **Imponderabilidade** | gravitação 1–2 | ok; campo, satélites e imponderabilidade vão além do "qualitativo"; Imponderabilidade falta no cronograma |

### Tópico estruturante 2: Leis de conservação da energia e do movimento linear
Objetos: trabalho e potência; energia mecânica; conservação da energia; momento linear e sua conservação; colisões.

| Descritor | Texto do edital | Caiu | AE | Apostila | cronograma.json | Situação |
|---|---|--:|---|---|---|---|
| [12] F12 | Trabalho de força constante e, **graficamente**, de força variável | 9 | trabalho-e-potencia | 4.1 › Trabalho de uma força constante, Trabalho total e da resultante, **Trabalho pela área do gráfico**, Trabalho do peso, Trabalho da força elástica | trabalho 1 (força constante), trabalho 2 (peso e elástica) | **lacuna no cronograma:** "Trabalho pela área do gráfico" é o centro do descritor e não aparece em `top`; também falta "Trabalho total" |
| [13] F13 | Explicações, previsões e cálculos com trabalho e potência | 8 | trabalho-e-potencia | 4.1 › Potência média, **Potência e velocidade**, Rendimento | trabalho 2 (Potência, Rendimento) | falta "Potência e velocidade" (P = F·v) no cronograma |
| [14] F14 | Energia cinética e trabalho da resultante | 6 | energia-mecanica | 4.2 › Energia cinética, Teorema da energia cinética | energia 1 | ok |
| [15] F15 | Forças conservativas e dissipativas; Ep pelo trabalho das conservativas | 3 | energia-mecanica | 4.1 › Trabalho do peso (não depende do caminho); 4.2 › Conservação, Sistemas dissipativos (o termo "forças conservativas" aparece 3 vezes no cap. 4) | energia 1–2 | ok, mas vale um slide explícito "conservativa × dissipativa" (só 3 menções na teoria) |
| [16] F16 | Ec, Ep gravitacional e elástica | 15 | energia-mecanica | 4.2 › Energia potencial gravitacional, Energia potencial elástica, **Gráficos de energia** | energia 1 | falta "Gráficos de energia" no cronograma |
| [17] F17 | Conservação da energia em fenômenos mecânicos | 14 | energia-mecanica | 4.2 › Conservação, Conservação na prática, Sistemas dissipativos | energia 2 | ok |
| [18] F18 | Conservação do momento linear em fenômenos unidimensionais | 14 | impulso-e-quantidade-de-movimento, colisoes | 4.3 e 4.4 | impulso 1–2, colisões 1–2 | ok |

### O que está fora do edital do Módulo I
- **1.1 Grandezas e unidades e 1.2 Notação científica, ordem de grandeza e algarismos significativos:** sem descritor próprio (são base para tudo). Já têm 4 partes prontas. O dono decidiu em 11/11/2026 que, na Teoria do Portal, eles "ficam só na apostila". Nos slides, manter (já feitos; uma questão de notação caiu em 2017).
- **Cap. 6 Hidrostática e Hidrodinâmica** (6.1 a 6.5): é **Módulo II** (Fluidos, descritores até [60]). Está na apostila do PISM I (decisão de 08/11/2026: "continuam na teoria de Física"), mas o AE mandou para o PISM II (26/10/2026) e o cronograma não tem nada dele. **Correto não fazer slides no PISM I.**
- **Movimento circular (2.6) e Força centrípeta (3.5):** não são objetos do conhecimento nomeados, mas entram por [2], [3] e [6] (movimento em duas dimensões) e caem na prova (2 + 4 questões). O dono mandou incluir na trilha em 11/11/2026 (itens fis-20 e 21). Manter.
- **Excessos dentro de itens do edital** (a teoria existe e a regra "conteúdo completo" manda pôr nos slides, mas o edital pede só o qualitativo): 3ª lei de Kepler com conta, campo gravitacional, satélites e imponderabilidade (3.6); MCUV já está fora da apostila (12/10/2026).

### Item do edital sem teoria
Nenhum. Os 18 descritores têm teoria na apostila e unidade no AE. As lacunas são **só do cronograma dos slides** (blocos da apostila que não entraram em nenhuma parte; lista no item 2).

---

## 2. AE × cronograma × apostila do curso

### 2.1 Capítulos
| AE (volumes) | cronograma.json | Apostila | Observação |
|---|---|---|---|
| Fundamentos | 1 Fundamentos | Cap. 1 Fundamentos | igual |
| Cinemática | 2 Cinemática | Cap. 2 Cinemática | igual |
| Dinâmica | 3 Dinâmica | Cap. 3 Dinâmica | igual |
| Energia e quantidade de movimento | 4 Energia e quantidade de movimento | Cap. 4 **Energia e momento** | nome diferente na apostila e no sistema (o edital da trilha também diz "Energia e momento") |
| Estática | 5 Estática | Cap. 5 Estática | igual. O edital da trilha (`editais.json`) ainda chama o capítulo de "Estática e hidrostática" (nome antigo) |
| (Fluidos foi para o PISM II) | não tem | Cap. 6 Hidrostática e Hidrodinâmica | fora do Módulo I |

### 2.2 Ordem dos subcapítulos
- **Cinemática:** AE e cronograma: conceitos básicos → MU → velocidade relativa → MUV → queda livre → **gráficos do movimento** → lançamentos → circular. Apostila: 2.1 … 2.6 circular → **2.7 gráficos** (no fim). A ordem do AE é a que vale para os slides (CLAUDE.md do `quarks-aulas`); a apostila do curso diverge. O Construtor de apostilas permite trocar a ordem pelas setas (decisão de 08/11/2026), então dá para alinhar a apostila publicada com os slides.
- **Velocidade relativa:** no AE é **unidade própria** (`velocidade-relativa`, que puxa da apostila 2.2 os blocos "Encontro e ultrapassagem" e "Velocidade relativa e composição"). Na apostila são blocos 4 e 5 de 2.2. No cronograma é a parte 4 de 4 do MU (`sub: movimento-uniforme`). O sistema não tem subcapítulo "Velocidade relativa" (o item fis-02 junta MU e referenciais). Sugestão: manter dentro do subcapítulo MU (numeração "Movimento uniforme · Parte k de 5"), porque o subcapítulo do sistema é esse, mas com **2 partes** para o assunto (ver 2.4).
- **Dinâmica, Energia e Estática:** a mesma ordem nos três (Newton, atrito, elástica, plano, centrípeta, gravitação; trabalho, energia, impulso, colisões; ponto material, corpo extenso). Detalhe: no edital da trilha, Torque e Máquinas simples (ordem 13–14) vêm **antes** de Trabalho (15). No AE e no cronograma, Estática vem por último. Não conflita com o PDF oficial, que não dá ordem.
- **Subcapítulos que faltam no cronograma:** nenhum subcapítulo do edital falta. Velocidade relativa está (como parte do MU), Trabalho e potência está (cap. 4), Estática está (cap. 5). Hidrostática não deve estar. **O que falta são blocos de teoria** dentro dos subcapítulos.

### 2.3 Blocos da apostila que não entram em nenhuma parte do cronograma
- 1.3: Subtração de vetores e produto por um número (as partes prontas já cobrem: vetores-1 tem "E para subtrair?")
- 2.1: Trajetória; Velocidade instantânea e função horária
- 2.2: Velocidade relativa (bloco curto separado, só em parte coberto pela parte 4)
- 2.3: Movimento acelerado e retardado; Velocidade média e encontros no MUV
- 2.4: Lançamento para baixo e encontros
- 2.5: A velocidade no lançamento horizontal
- 2.6: Ângulos em radianos; As marchas da bicicleta
- 2.7: Gráfico posição × tempo; Gráfico velocidade × tempo; Área sob o gráfico; Gráfico aceleração × tempo (o cronograma tem só 1 parte com os 2 últimos blocos)
- 3.1: Força normal fica junto com Peso (ok); nada falta
- 3.2: Resistência do ar e velocidade limite
- 3.3: Dinamômetro
- 3.4: Plano inclinado com polia
- 3.5: Resultante centrípeta; Lombada e depressão (o `top` "Pêndulo" corresponde a "Pêndulo e resultante tangencial")
- 3.6: Terceira lei de Kepler; Imponderabilidade
- 4.1: Trabalho total e trabalho da resultante; **Trabalho pela área do gráfico**; Potência e velocidade
- 4.2: Gráficos de energia
- 5.1: Resultante de um sistema de forças
- 5.2: Binário; Barras articuladas; Tipos de equilíbrio e tombamento ("Centro de massa" do cronograma = "Centro de gravidade e centro de massa")

Também há nomes diferentes: cronograma "Peso e normal" = apostila "Força peso" + "Força normal"; "Força centrípeta e curvas" = "Resultante centrípeta" + "Curvas"; "Atrito na freada" igual; "Centro de massa" = "Centro de gravidade e centro de massa".

### 2.4 Tamanho de cada subcapítulo na apostila e partes necessárias

Medida das partes prontas: grandezas (2 028 palavras), notação (1 789) e vetores (2 718) couberam em 2 partes cada, com 12 a 20 telas por parte, ou seja, **cerca de 1 000 a 1 350 palavras de teoria e até 3 exemplos por parte de 20 min**, mais 2 ou 3 questões. `mu-1` (Função horária do MU, só 689 palavras e 1 exemplo) teve 17 telas e 2 questões. Regra usada abaixo: no máximo ~1 300 palavras e ~3 exemplos por parte, cortando sempre entre blocos (`Teoria:`) e na ordem da apostila.

| Subcap. | Palavras | Exemplos | Figuras | Blocos | Partes no cronograma | Partes propostas |
|---|--:|--:|--:|--:|--:|--:|
| 1.1 Grandezas e unidades | 2 028 | 4 | 1 | 3 | 2 (prontas) | 2 |
| 1.2 Notação científica | 1 789 | 4 | 2 | 3 | 2 (prontas) | 2 |
| 1.3 Vetores | 2 718 | 5 | 11 | 4 | 2 (prontas) | 2 |
| 2.1 Conceitos básicos | 2 678 | 4 | 3 | 6 | 2 | 2 |
| 2.2 MU (sem velocidade relativa) | 1 808 | 4 | 4 | 3 | 3 (1 pronta) | 3 |
| 2.2 Velocidade relativa e composição | 1 854 | 2 | 4 | 2 | 1 | 2 |
| 2.3 MUV | 3 175 | 5 | 4 | 6 | 2 | 3 |
| 2.4 Queda livre e lançamento vertical | 2 530 | 5 | 5 | 4 | 2 | 2 |
| 2.7 Gráficos do movimento | 3 513 | 5 | 9 | 6 | 1 | 3 |
| 2.5 Lançamento horizontal e oblíquo | 3 045 | 6 | 8 | 5 | 2 | 3 |
| 2.6 Movimento circular | 2 770 | 6 | 6 | 6 | 2 | 3 |
| 3.1 Leis de Newton | 3 722 | 6 | 7 | 8 | 2 | 3 |
| 3.2 Atrito | 2 059 | 5 | 4 | 4 | 1 | 2 |
| 3.3 Força elástica | 1 119 | 4 | 5 | 3 | 1 | 1 |
| 3.4 Plano inclinado | 1 690 | 5 | 3 | 3 | 1 | 2 |
| 3.5 Força centrípeta | 2 335 | 5 | 6 | 5 | 2 | 2 |
| 3.6 Gravitação universal | 3 686 | 6 | 8 | 6 | 2 | 3 |
| 4.1 Trabalho e potência | 3 968 | 6 | 8 | 8 | 2 | 3 |
| 4.2 Energia mecânica | 4 828 | 5 | 11 | 8 | 2 | 4 |
| 4.3 Impulso e quantidade de movimento | 2 921 | 6 | 6 | 4 | 2 | 3 |
| 4.4 Colisões | 2 567 | 5 | 6 | 4 | 2 | 2 |
| 5.1 Equilíbrio do ponto material | 2 347 | 5 | 6 | 4 | 2 | 2 |
| 5.2 Equilíbrio do corpo extenso | 4 248 | 6 | 12 | 8 | 3 | 4 |
| **Total** | | | | | **43** | **58** |
| (fora: 6.1–6.5 Hidrostática) | 7 667 | 19 | 12 | 16 | 0 | 0 |

### 2.5 Lista completa proposta (capítulo › subcapítulo › parte k de n › tópicos)

**Capítulo 1 · Fundamentos (6 partes, todas prontas; bloco do PISM pronto)**
1. Grandezas e unidades · 1 de 2: Grandezas e o SI; Conversão de unidades ✔
2. Grandezas e unidades · 2 de 2: Análise dimensional ✔
3. Notação científica e ordem de grandeza · 1 de 2: Notação científica ✔
4. Notação científica e ordem de grandeza · 2 de 2: Ordem de grandeza; Algarismos significativos ✔
5. Vetores · 1 de 2: Escalares e vetoriais; Soma; Subtração e produto por número ✔
6. Vetores · 2 de 2: Decomposição de vetores ✔
- Fundamentos · Questões do PISM ✔ (2 oficiais: FIS-0313 e FIS-0323)

**Capítulo 2 · Cinemática (21 partes)**
7. Conceitos básicos · 1 de 2: Referencial, repouso e movimento; **Trajetória**; Posição e deslocamento
8. Conceitos básicos · 2 de 2: Velocidade média; **Velocidade instantânea e função horária**; Aceleração média
9. Movimento uniforme · 1 de 5: Função horária do MU ✔ (`mu-1`)
10. Movimento uniforme · 2 de 5: Gráficos do MU
11. Movimento uniforme · 3 de 5: Encontro e ultrapassagem
12. Movimento uniforme · 4 de 5: **Velocidade relativa** no mesmo eixo (mesmo sentido e sentidos opostos; ultrapassagem de ônibus e caminhão; esteira)
13. Movimento uniforme · 5 de 5: Composição de movimentos (barco no rio; chuva vista do carro)
14. MUV · 1 de 3: **Movimento acelerado e retardado**; Funções horárias do MUV
15. MUV · 2 de 3: **Velocidade média e encontros no MUV**; Gráficos do MUV
16. MUV · 3 de 3: Equação de Torricelli; Aceleração e frenagem
17. Queda livre e lançamento vertical · 1 de 2: Queda livre; Lançamento vertical para cima
18. Queda livre e lançamento vertical · 2 de 2: Tempo de subida e altura máxima; **Lançamento para baixo e encontros**
19. Gráficos do movimento · 1 de 3: **Gráfico s × t** (inclinação, tangente = velocidade instantânea); **Gráfico v × t**
20. Gráficos do movimento · 2 de 3: **Área sob o gráfico**; **Gráfico a × t**
21. Gráficos do movimento · 3 de 3: Gráficos com várias fases; De um gráfico para o outro
22. Lançamento horizontal e oblíquo · 1 de 3: Lançamento horizontal; **A velocidade no lançamento horizontal**
23. Lançamento horizontal e oblíquo · 2 de 3: Decompor a velocidade; Lançamento oblíquo
24. Lançamento horizontal e oblíquo · 3 de 3: Alcance e altura máxima
25. Movimento circular · 1 de 3: Período e frequência; **Ângulos em radianos**
26. Movimento circular · 2 de 3: Velocidade angular e linear; Aceleração centrípeta
27. Movimento circular · 3 de 3: Transmissão de movimento; **As marchas da bicicleta**
- Cinemática · Questões do PISM (28 oficiais no banco: conceitos 4, MU 3, MUV 6, queda 2, gráficos 4, lançamentos 7, circular 2)

**Capítulo 3 · Dinâmica (13 partes)**
28. Leis de Newton · 1 de 3: Primeira, segunda e terceira lei
29. Leis de Newton · 2 de 3: Força peso; Força normal; Tração e blocos ligados
30. Leis de Newton · 3 de 3: Elevadores; Polias
31. Atrito · 1 de 2: Atrito estático; Atrito cinético e coeficiente
32. Atrito · 2 de 2: Atrito na freada; **Resistência do ar e velocidade limite**
33. Força elástica · 1 de 1: Lei de Hooke; **Dinamômetro**; Associação de molas
34. Plano inclinado · 1 de 2: Sem atrito; **Com polia**
35. Plano inclinado · 2 de 2: Com atrito
36. Força centrípeta · 1 de 2: **Resultante centrípeta**; Curvas; **Lombada e depressão**
37. Força centrípeta · 2 de 2: Globo da morte e looping; Pêndulo e resultante tangencial
38. Gravitação universal · 1 de 3: Leis de Kepler; **Terceira lei de Kepler**
39. Gravitação universal · 2 de 3: Lei da gravitação universal; Campo gravitacional
40. Gravitação universal · 3 de 3: Satélites e órbitas; **Imponderabilidade**
- Dinâmica · Questões do PISM (14 oficiais: Newton 7, atrito 1, centrípeta 4, gravitação 2; elástica e plano têm 0)

**Capítulo 4 · Energia e quantidade de movimento (12 partes)**
41. Trabalho e potência · 1 de 3: Trabalho de força constante; **Trabalho total e da resultante**; **Trabalho pela área do gráfico**
42. Trabalho e potência · 2 de 3: Trabalho do peso; Trabalho da força elástica (conservativas × atrito)
43. Trabalho e potência · 3 de 3: Potência média; **Potência e velocidade**; Rendimento
44. Energia mecânica · 1 de 4: Energia cinética; Teorema da energia cinética
45. Energia mecânica · 2 de 4: Ep gravitacional; Ep elástica; Conservação da energia mecânica
46. Energia mecânica · 3 de 4: Conservação na prática; **Gráficos de energia**
47. Energia mecânica · 4 de 4: Sistemas dissipativos (forças conservativas × dissipativas, [15])
48. Impulso e quantidade de movimento · 1 de 3: Impulso; Quantidade de movimento
49. Impulso e quantidade de movimento · 2 de 3: Teorema do impulso
50. Impulso e quantidade de movimento · 3 de 3: Conservação da quantidade de movimento
51. Colisões · 1 de 2: Antes e depois; Colisão inelástica; Coeficiente de restituição
52. Colisões · 2 de 2: Colisões elástica e parcialmente elástica
- Energia · Questões do PISM (30 oficiais: trabalho 7, energia 9, impulso 9, colisões 5)

**Capítulo 5 · Estática (6 partes)**
53. Equilíbrio do ponto material · 1 de 2: **Resultante de um sistema de forças**; Resultante nula
54. Equilíbrio do ponto material · 2 de 2: Decomposição de forças; Fios com ângulos diferentes
55. Equilíbrio do corpo extenso · 1 de 4: Momento de uma força; **Binário**; Condições de equilíbrio
56. Equilíbrio do corpo extenso · 2 de 4: **Barras articuladas**; Alavancas
57. Equilíbrio do corpo extenso · 3 de 4: Centro de gravidade e centro de massa; **Tipos de equilíbrio e tombamento**
58. Equilíbrio do corpo extenso · 4 de 4: Máquinas simples
- Estática · Questões do PISM (3 oficiais, todas de corpo extenso)

**Total: 58 partes** (7 já prontas: grandezas 1–2, notação 1–2, vetores 1–2 e `mu-1`) + **5 blocos de Questões do PISM** (1 pronto: `fundamentos-pism`). Faltam **51 partes e 4 blocos**.

### 2.6 Onde a proposta diverge do cronograma atual (43 → 58 partes)
| Subcapítulo | Cronograma | Proposta | Motivo |
|---|--:|--:|---|
| MU (com velocidade relativa) | 4 | 5 | velocidade relativa (1 854 palavras, 2 blocos) não cabe numa parte; vira 4 de 5 e 5 de 5 |
| MUV | 2 | 3 | entram "acelerado e retardado" e "velocidade média e encontros no MUV" |
| Queda livre | 2 | 2 | mesmo número, divisão nova (entra "lançamento para baixo e encontros") |
| Gráficos do movimento | 1 | 3 | os 4 primeiros blocos (s × t, v × t, área, a × t) estão fora do cronograma; F2 e F3 são os descritores que mais caem (24 vezes cada) |
| Lançamentos | 2 | 3 | entra "a velocidade no lançamento horizontal"; oblíquo tem 880 palavras e 2 exemplos |
| Movimento circular | 2 | 3 | entram "radianos" e "marchas da bicicleta" |
| Leis de Newton | 2 | 3 | 3 722 palavras, 8 blocos |
| Atrito | 1 | 2 | entra "resistência do ar e velocidade limite" |
| Plano inclinado | 1 | 2 | entra "plano inclinado com polia" |
| Força centrípeta | 2 | 2 | mesmo número, divisão nova (entram resultante centrípeta e lombada/depressão) |
| Gravitação | 2 | 3 | entram 3ª lei de Kepler e imponderabilidade |
| Trabalho e potência | 2 | 3 | entram trabalho total, **área do gráfico** ([12]) e P = F·v |
| Energia mecânica | 2 | 4 | 4 828 palavras, 11 figuras, entra "gráficos de energia" |
| Impulso | 2 | 3 | o teorema do impulso tem 3 exemplos |
| Corpo extenso | 3 | 4 | entram binário, barras articuladas, tipos de equilíbrio e tombamento |

Se o dono quiser ficar mais perto de 43 partes, os candidatos a corte (por estarem além do "qualitativo" do edital ou por repetirem o que já foi dado) são: Gráficos 1 de 3 (s × t e v × t já aparecem no MU e no MUV), Gravitação 3 de 3 (satélites e imponderabilidade) e Movimento circular 3 de 3 (marchas). Isso daria 55. Cortar contraria a regra "conteúdo completo" do `quarks-aulas/CLAUDE.md`; seria uma decisão do dono.

### 2.7 Outros pontos achados
- **Blocos de Questões do PISM grandes demais:** a regra é "um arquivo extra" por capítulo, mas Cinemática tem 28 oficiais e Energia 30 (com cerca de 3 a 5 min por questão com a resolução, isso passa de 1 h). No IF o dono aceitou "Parte 1 de 2". Para o PISM I, é preciso decidir se o bloco do capítulo se divide (ex.: Cinemática em 2 ou 3) ou se parte das oficiais vai para as questões das partes. Pela regra de 02/11/2026, todas as oficiais estão na apostila, e as questões dos slides têm de estar nela.
- **Tempo disponível (contexto):** o PISM I online de 2027 tem Física 1 h por semana (quarta), de 07/06 a 11/12/2027 (cerca de 26 aulas). 58 partes de 20 min dão cerca de 19 h, mais os blocos do PISM (cerca de 4 a 6 h). Cabe, com pouca folga para exercícios (decisão de 06/11/2026, Teia).
- **`plano.md` desatualizado:** a tabela de subcapítulos ainda lista `cap05-estatica-e-hidrostatica.md`, "Estática e hidrostática" e os blocos antigos; não reflete os caps. 5 e 6 de 08/11/2026.
- **`editais.json` (semente):** sem fis-20 e fis-21 e com o capítulo "Estática e hidrostática" (nome antigo). Se o sistema for reiniciado a partir da semente, os dois itens somem.
- **Duplicação no AE:** "Encontro e ultrapassagem" está nas Dicas da teoria de `movimento-uniforme` **e** de `velocidade-relativa`.
- **Pendência na apostila (plano.md, 08/11/2026):** o bloco 5 novo de composição de movimentos em 2.2 ficou duplicado e bloqueado no sistema; o dono precisa apagar. Isso afeta a fonte da parte "Movimento uniforme · 5 de 5".

---

## 3. Decisões do dono que afetam estes slides

| Data | Decisão | Arquivo |
|---|---|---|
| 12/10/2026 | Alcance só como A = 2·v0x·v0y/g (sem sen 2θ); MCUV fora; revisão de seno e cosseno em 2.5 remete a 1.3 | `apostilas/pism1/fisica/plano.md` |
| 12/10/2026 | Nos exemplos e figuras da teoria, só ângulos notáveis (0°, 30°, 45°, 60°, 90°); ordem de grandeza pelo critério de 3,16 | `plano.md` (repetido em `decisoes/registro.md`, 08/11/2026) |
| 14/10/2026 | O cronograma de estudos segue o edital da prova (PISM 2027, triênio atual); "o edital é a regra maior" | `decisoes/registro.md` |
| 18/10/2026 | Cada questão PISM vale pelo módulo do edital atual (afeta quais oficiais entram nos blocos do PISM I) | `decisoes/registro.md` |
| 26/10/2026 | AE da Física do 1º ano segue o edital do PISM I: hidrostática foi para o PISM II; acréscimo do dono: velocidade relativa (lição nova "Velocidade relativa e composição de movimentos", PISM1-F4) | `apostilas/ae/pism1/fisica/ordem.md`; `registro.md`; `plano.md`; `roteiros/acompanhamento-escolar.md` |
| 26/10/2026 | A ordem do AE é "a ordem certa de aprender" | `ae/pism1/fisica/ordem.md` |
| 27/10/2026 | Sem órbitas no fundo dos slides de conteúdo nem em volta da câmera | `quarks-aulas/CLAUDE.md` |
| 28/10/2026 | Slides só na aba Slides do sistema (login de professor); resolução do professor na tela (✍ Resolução), uma linha curta de quadro por clique; numeração das partes dentro do subcapítulo ("Movimento uniforme · Parte 1 de 4", título da parte no h1) | `registro.md` (Slides das aulas no sistema); `quarks-aulas/CLAUDE.md` |
| 01/11/2026 | Animações das figuras viram padrão (com função, lentas, fora da zona da câmera, confere com vídeo) | `registro.md`; `quarks-aulas/CLAUDE.md` |
| 02/11/2026 | A apostila é a fonte; toda questão dos slides está na apostila com "▶ resolvida no vídeo"; 10 Modelo + todas as oficiais no fim de cada subcapítulo; gêmeas só em simulado; primeiro o capítulo da apostila, depois os slides | `registro.md`; `quarks-cerebro/CLAUDE.md`; `quarks-aulas/CLAUDE.md` |
| 03/11/2026 | Questão anulada ou com erro de prova não entra nos slides (troca-se; anulada pode virar a gêmea correta); "Reflexão e refração" virou 2 partes por passar de 20 min (precedente de dividir parte longa) | `registro.md` (Slides de Física e Matemática do IF); `quarks-aulas/planejamento/questoes-if.md` |
| 06/11/2026 | Produtos de 2027: PISM I e II online ao vivo em Física, Química, Matemática e Português; Teia: Física do PISM I às quartas, 1 h, de 07/06 a 11/12/2027 | `registro.md` |
| 08/11/2026 | Teoria da Física do PISM I refeita a partir do livro de base, sem nenhuma menção ao livro (nem nos slides), figuras novas nas cores da Física (#0F8B8D); hidrostática continua na teoria do PISM I no sistema; exercícios do livro viraram "exercício em sala" + 2 gêmeas (`pism1-fisica-sala-cNN`, fonte Modelo Livros) | `registro.md`; `plano.md`; `pendencias.md` |
| 08/11/2026 | Construtor de apostilas: fora do edital vem desmarcado; setas para trocar a ordem dos subcapítulos (permite pôr Gráficos antes de Lançamentos na apostila publicada) | `registro.md` |
| 09/11/2026 | No Quarks não existe meia aula: conteúdo, exercícios e revisão são sempre aula inteira | `registro.md`; `quarks-cerebro/CLAUDE.md` |
| 11/11/2026 | Teoria do Portal: Movimento circular e Força centrípeta entram (itens fis-20 e fis-21, gestão 25.30); Grandezas, Notação, Equilíbrio do ponto material e Hidrostática "ficam só na apostila" (vale para o Portal, não para os slides) | `apostilas/pism1/fisica/portal/CRONOGRAMA.md` (seção 4); `pendencias.md` |
| 12/11/2026 | Na apostila (3.4), sen 60° ≈ 0,85 e 20√3 ≈ 34 N seguem a convenção √3 ≈ 1,7 (não é erro); o Portal usa 0,87. Nos slides, manter a convenção da apostila | `pendencias.md` (Lote 5) |

Não achei nenhuma decisão do dono, depois de 03/11/2026, específica sobre os slides do PISM I. O cronograma do PISM I em `cronograma.json` foi montado antes da teoria refeita em 08/11/2026 e não acompanhou os blocos novos.
