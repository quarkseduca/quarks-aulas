# Estudo · Questões de Física do PISM I para os slides

Data: 04/12/2026. Só estudo: nada foi criado nos repositórios, nada gravado no sistema.

**Fontes lidas:** as 11 provas em `quarks-cerebro/apostilas/questoes/oficiais/pism1/<ano>/dia2-fisica.md` (2016 a 2026) e as questões com `Módulo: PISM I` das provas do PISM II; o raio-x (`apostilas/raio-x-provas.md`, seção "PISM I · Física"); `apostilas/pism1/fisica/plano.md` e `cap01` a `cap06`; o cronograma `quarks-aulas/planejamento/cronograma.json` (`pism1/fisica`); as Modelo em `questoes/modelos/pism1/fisica/` e `questoes/modelos/ae-portal/pism1/fisica/`; as gêmeas em `questoes/gemeas/pism1/fisica/`; as triagens e conferências do Portal (`apostilas/pism1/fisica/portal/fis*/`); `decisoes/registro.md` (02/11 e 03/11/2026), `pendencias.md`, `analises/2026-10-19-limpeza-banco/` e `questoes/mutirao/notas-para-o-dono.md`.

**Sistema (só leitura):** duas rotas GET documentadas em `contratos/importacao-banco.md`: `importar.php?a=ler` (o banco inteiro, 54.200 questões, 12.187 de Física) e `importar.php?a=repetidas&parecidas=1&disciplina=Física`. Nenhuma escrita.

## Resumo em 10 linhas

1. **São 77 oficiais, e não 88:** cada prova tem 7 questões de Física (5 objetivas, q11 a q15, e 2 discursivas, f-a1 e f-a2). Somam-se **4 oficiais do Módulo I que caíram na prova do PISM II** (FIS-0469 e FIS-0471 de 2016, FIS-0443 de 2018 e FIS-0356 de 2022). Total do Módulo I: 81.
2. **Por capítulo:** Fundamentos 2 · Cinemática 28 · Dinâmica 14 · Energia e momento 30 · Estática 3. Somando as do PISM II: Cinemática 30 e Energia e momento 32.
3. **Anulada:** FIS-0269 (2022 q13, lançamento oblíquo). Pela regra do dono, entra uma gêmea correta, mas **ela ainda não existe no banco**. Não faz falta, porque o capítulo tem outras 6 de lançamentos. Também anulada: FIS-0469 (prova do PISM II).
4. **Com erro de prova (regra: trocar):** FIS-0242 (2026 q12): a alternativa E troca minutos por segundos e, lida ao pé da letra, também fica certa. Ficam para o dono decidir: FIS-0267 (2022 q11, radar de 40 km/h contra um gráfico que começa em 36 km/h; a resposta não muda) e FIS-0249 (2025 q14, o gabarito despreza um peso de 20% sem avisar).
5. **Problema de código no banco:** 4 códigos dos arquivos do cérebro **foram apagados do banco em 19/10/2026** (limpeza R2): FIS-0342, FIS-0311, FIS-0291 e FIS-0275. No banco ficaram as cópias antigas FIS-0200, FIS-0211, FIS-0190 e FIS-0199, com fonte "PISM" (sem o "I") e caminhos antigos. Do jeito que está, essas 4 oficiais **não aparecem como PISM I** na apostila nem no filtro.
6. **Cópias antigas:** outras 23 oficiais têm no banco uma cópia "PISM" de 81% a 100% igual (lista na seção 4). A apostila e os slides têm de usar só os códigos "PISM I".
7. **Subcapítulos sem nenhuma oficial:** Grandezas e unidades, Força elástica, Plano inclinado e Equilíbrio do ponto material. Atrito, Notação científica e Vetores têm 1 cada.
8. **Estilo da banca:** contexto do dia a dia em 75%; g = 10 em todas as provas; só ângulos notáveis (30°, 45°, 60°), às vezes com valor aproximado (sen 45° = 0,7; sen 60° = 0,87); nenhum π na prova do PISM I. Afirmativas I/II/III quase não aparecem (2 em 77). Contas curtas com conversão de unidade (km/h ↔ m/s, cm/s, g, ms, km/min) são a regra. **13 das 22 discursivas são de Energia e momento.**
9. **Blocos "Questões do PISM" propostos:** Fundamentos 1 (já pronto) · Cinemática 3 · Dinâmica 2 · Energia e momento 4 · Estática 1. São 11 arquivos, com 3 a 7 questões cada (cerca de 20 min). Em cada capítulo sobram oficiais para as partes.
10. **Modelo:** há de 20 a 191 Modelo PISM I por subcapítulo, todas no banco. Dá para cobrir 2 a 4 questões por parte sem repetir, mesmo no Movimento uniforme (4 partes). Falta saber **quais 10 Modelo estão na apostila**: não há rota de leitura das apostilas no contrato, e o cérebro não registra a definição da apostila de Física do PISM I (veja a seção 4).

## 1. Todas as oficiais de Física do PISM I (77)

Legenda: Fund. = Fundamentos, Cin. = Cinemática, Din. = Dinâmica, Energia = Energia e momento, Est. = Estática. Nível = o do banco (1 a 5). "Fig./gráf." diz se o enunciado ou as alternativas têm figura ou gráfico. Os códigos em negrito na observação têm problema no banco (seção 4.3).

| Ano | Nº | Código | Capítulo › subcapítulo › subcap. 2 | Gab. | Anulada | Erro aparente | Fig./gráf. | Tipo | Nível | Observação |
|---|---|---|---|---|---|---|---|---|---|---|
| 2016 | q11 | FIS-0340 | Cin. › Lançamento horizontal e oblíquo › Lançamento horizontal | B | não | — | — | obj. afirmativas (I–IV), conceito | 2 | texto longo (220 palavras) |
| 2016 | q12 | FIS-0341 | Cin. › Conceitos básicos › Velocidade média | B | não | — | — | obj. conta (potências de 10) | 3 |  |
| 2016 | q13 | FIS-0342 | Din. › Atrito › Atrito estático | C | não | — | — | obj. conceito | 2 | **código apagado no banco** (19/10); no banco está FIS-0200, fonte "PISM" |
| 2016 | q14 | FIS-0343 | Energia › Trabalho e potência › Trabalho da força peso e elástica | B | não | — | — | obj. conta | 3 | plano 60°, sen 60° = 0,87 dado |
| 2016 | q15 | FIS-0344 | Din. › Leis de Newton › Polias | B | não | — | figura | obj. conta | 3 | máquina de Atwood (portão e contrapeso) |
| 2016 | f-a1 | FIS-0345 | Cin. › Lançamento horizontal e oblíquo › Alcance e altura máxima | (disc.) | não | — | figura | disc. conta (3 itens) | 3 | item a é energia elástica (cap. 4); sen 45° = 0,7 dado |
| 2016 | f-a2 | FIS-0346 | Energia › Colisões › Colisão inelástica | (disc.) | não | — | — | disc. conta (2 itens) | 2 | item a é quantidade de movimento |
| 2017 | q11 | FIS-0323 | Fund. › Notação científica e ordem de grandeza › Ordem de grandeza | E | não | — | — | obj. conta (ordem de grandeza) | 3 | usa MU (cap. 2); já está em `fundamentos-pism.html` |
| 2017 | q12 | FIS-0324 | Cin. › Movimento uniformemente variado › Funções horárias do MUV | A | não | — | — | obj. conta | 2 |  |
| 2017 | q13 | FIS-0325 | Din. › Leis de Newton › Terceira lei (ação e reação) | D | não | — | figura | obj. conceito (lista 1–4 de forças) | 2 | classificada "Terceira lei"; na verdade é identificar forças no balanço (diagrama) |
| 2017 | q14 | FIS-0326 | Din. › Gravitação universal › Satélites e órbitas | D | não | — | — | obj. conceito | 2 | satélite geoestacionário |
| 2017 | q15 | FIS-0327 | Energia › Impulso e quantidade de movimento › Teorema do impulso | C | não | — | — | obj. conta (2 etapas) | 3 | impulso + equilíbrio (sacos de cimento) |
| 2017 | f-a1 | FIS-0328 | Din. › Leis de Newton › Segunda lei (princípio fundamental) | (disc.) | não | — | figura | disc. conta (itens) | 3 | halterofilista, 2ª lei e equilíbrio |
| 2017 | f-a2 | FIS-0329 | Energia › Colisões › Colisão elástica | (disc.) | não | — | — | disc. conta (3 itens) | 3 | unidades em cm/s e g; item a é energia cinética |
| 2018 | q11 | FIS-0309 | Cin. › Movimento uniforme › Velocidade relativa | B | não | — | figura | obj. conta | 3 | velocidade relativa, sentidos opostos |
| 2018 | q12 | FIS-0310 | Energia › Impulso e quantidade de movimento › Teorema do impulso | C | não | — | — | obj. conta (ordem de grandeza) | 3 | 108 km/h → m/s |
| 2018 | q13 | FIS-0311 | Energia › Trabalho e potência › Potência | B | não | — | — | obj. conceito | 3 | **código apagado no banco** (19/10); no banco está FIS-0211, fonte "PISM" |
| 2018 | q14 | FIS-0312 | Energia › Energia mecânica e conservação › Energia cinética | E | não | — | gráfico | obj. leitura de gráfico | 3 | Ec a partir do gráfico v × t |
| 2018 | q15 | FIS-0313 | Fund. › Vetores › Soma de vetores | A | não | — | figura | obj. conta (vetores) | 3 | 30°; já está em `fundamentos-pism.html` |
| 2018 | f-a1 | FIS-0314 | Cin. › Lançamento horizontal e oblíquo › Lançamento horizontal | (disc.) | não | — | figura | disc. conta (3 itens) | 3 | item a é impulso (cap. 4); b e c são lançamento horizontal |
| 2018 | f-a2 | FIS-0315 | Energia › Impulso e quantidade de movimento › Teorema do impulso | (disc.) | não | — | — | disc. conta (3 itens) | 4 | trabalho do peso + queda + impulso com o peso na resultante |
| 2019 | q11 | FIS-0302 | Cin. › Lançamento horizontal e oblíquo › Lançamento horizontal | B | não | — | gráfico | obj. leitura de gráfico | 3 | gráfico h × t do pacote |
| 2019 | q12 | FIS-0303 | Cin. › Movimento uniformemente variado › Gráficos do MUV | C | não | — | gráfico | obj. leitura de gráfico | 3 | v × t que não parte da origem; resposta em km/h |
| 2019 | q13 | FIS-0304 | Din. › Força centrípeta › Curvas | E | não | — | figura | obj. conceito | 3 | lombada (viaduto em arco) |
| 2019 | q14 | FIS-0305 | Cin. › Movimento uniformemente variado › Aceleração e frenagem | E | não | — | figura | obj. conta | 2 | frenagem, resposta em km/h; enunciado longo (174 palavras) |
| 2019 | q15 | FIS-0306 | Energia › Trabalho e potência › Rendimento | B | não | — | — | obj. conta | 3 | usina: potência, rendimento e vazão |
| 2019 | f-a1 | FIS-0307 | Energia › Impulso e quantidade de movimento › Teorema do impulso | (disc.) | não | — | — | disc. conta (2 itens) | 3 | item B pede trabalho e altura (energia) |
| 2019 | f-a2 | FIS-0308 | Energia › Impulso e quantidade de movimento › Teorema do impulso | (disc.) | não | — | — | disc. conta (2 itens) | 3 | item B é queda sem resistência do ar (energia) |
| 2020 | q11 | FIS-0288 | Cin. › Conceitos básicos › Velocidade média | D | não | — | — | obj. conta | 2 | viagem com parada |
| 2020 | q12 | FIS-0289 | Cin. › Gráficos do movimento › Gráfico aceleração × tempo | B | não | — | gráfico (5) | obj. leitura de gráfico (5 gráficos nas alternativas) | 2 |  |
| 2020 | q13 | FIS-0290 | Din. › Força centrípeta › Globo da morte e looping | D | não | — | — | obj. conceito (expressões T e P) | 3 | looping: ponto alto, baixo e lateral |
| 2020 | q14 | FIS-0291 | Din. › Leis de Newton › Primeira lei (inércia) | C | não | — | — | obj. conceito | 2 | **código apagado no banco** (19/10); no banco está FIS-0190, fonte "PISM" |
| 2020 | q15 | FIS-0292 | Energia › Impulso e quantidade de movimento › Teorema do impulso | D | não | — | — | obj. conta | 2 | impulso em dois tempos de parada |
| 2020 | f-a1 | FIS-0293 | Energia › Energia mecânica e conservação › Conservação da energia mecânica | (disc.) | não | — | — | disc. conta (2 itens) | 3 | rampa sem atrito + areia com atrito |
| 2020 | f-a2 | FIS-0294 | Energia › Energia mecânica e conservação › Energia potencial elástica | (disc.) | não | — | — | disc. conta (2 itens) | 4 | mola do elevador; item B é força média (impulso) |
| 2021 | q11 | FIS-0274 | Cin. › Conceitos básicos › Aceleração média | B | não | leve: não diz que parte do repouso | figura | obj. conta | 2 | aceleração "em g", ms |
| 2021 | q12 | FIS-0275 | Cin. › Movimento circular › Aceleração centrípeta | D | não | — | figura | obj. conceito | 2 | **código apagado no banco** (19/10); no banco está FIS-0199, fonte "PISM" |
| 2021 | q13 | FIS-0276 | Energia › Colisões › Colisão elástica | E | não | — | — | obj. conta | 3 | elástica com corpo parado, cm/s |
| 2021 | q14 | FIS-0277 | Energia › Trabalho e potência › Trabalho de uma força constante | C | não | — | figura | obj. conceito + conta | 3 | trabalho em trajetória fechada (distância, não deslocamento) |
| 2021 | q15 | FIS-0278 | Energia › Energia mecânica e conservação › Teorema da energia cinética | A | não | — | gráfico (5) | obj. leitura de gráfico (gráficos nas alternativas) | 4 | W × K e ponto em T/2 (exige MUV) |
| 2021 | f-a1 | FIS-0279 | Cin. › Queda livre e lançamento vertical › Queda livre | (disc.) | não | — | — | disc. conta (3 itens) | 3 | distância no último segundo |
| 2021 | f-a2 | FIS-0280 | Energia › Energia mecânica e conservação › Sistemas dissipativos | (disc.) | não | — | figura | disc. conta (3 itens) | 3 | perde 75% da energia no atrito |
| 2022 | q11 | FIS-0267 | Cin. › Gráficos do movimento › Área sob o gráfico | B | não | **sim**: o texto diz radar de 40 km/h e o gráfico começa em 10 m/s = 36 km/h (não muda a resposta) | gráfico | obj. leitura de gráfico | 3 | área sob v × t |
| 2022 | q12 | FIS-0268 | Cin. › Movimento uniformemente variado › Aceleração e frenagem | C | não | — | — | obj. conta | 3 | tempo de reação + frenagem |
| 2022 | q13 | FIS-0269 | Cin. › Lançamento horizontal e oblíquo › Lançamento oblíquo | — | **sim** | anulada (texto pede "distância mínima", resposta é o alcance) | — | obj. conta | 3 | sem gêmea no banco |
| 2022 | q14 | FIS-0270 | Energia › Trabalho e potência › Trabalho da força peso e elástica | E | não | — | — | obj. conceito + conta | 3 | alt. C usa energia cinética |
| 2022 | q15 | FIS-0271 | Energia › Impulso e quantidade de movimento › Conservação da quantidade de movimento | D | não | — | — | obj. conceito | 4 | astronauta e nave: forças iguais, acelerações diferentes |
| 2022 | f-a1 | FIS-0272 | Din. › Força centrípeta › Pêndulo | (disc.) | não | — | figura | disc. conta (3 itens + diagrama) | 4 | esfera com 2 fios; 60°, √3 |
| 2022 | f-a2 | FIS-0273 | Energia › Trabalho e potência › Trabalho da força peso e elástica | (disc.) | não | — | gráfico | disc. conta + leitura de gráfico | 3 | área do gráfico F × Δx; constante elástica |
| 2023 | q11 | FIS-0260 | Cin. › Gráficos do movimento › Gráfico posição × tempo | E | não | — | gráfico | obj. leitura de gráfico | 3 | odômetro s × t em km e min; conversão para m/s |
| 2023 | q12 | FIS-0261 | Cin. › Lançamento horizontal e oblíquo › Lançamento oblíquo | D | não | — | — | obj. conceito + conta | 3 | dois projéteis, 30° |
| 2023 | q13 | FIS-0262 | Din. › Força centrípeta › Pêndulo | D | não | — | figura | obj. conta | 3 | tração no ponto baixo do pêndulo: precisa de energia (cap. 4) |
| 2023 | q14 | FIS-0263 | Energia › Colisões › Colisão inelástica | B | não | — | — | obj. conta | 3 | energia dissipada na colisão (peixes) |
| 2023 | q15 | FIS-0264 | Din. › Gravitação universal › Satélites e órbitas | C | não | — | — | obj. conceito | 2 | satélites de massas diferentes na mesma órbita |
| 2023 | f-a1 | FIS-0265 | Est. › Equilíbrio do corpo extenso › Momento de uma força (torque) | (disc.) | não | — | figura | disc. conta (itens) | 3 | torque na chave de boca, 30°/60° |
| 2023 | f-a2 | FIS-0266 | Energia › Impulso e quantidade de movimento › Teorema do impulso | (disc.) | não | — | — | disc. conta (2 itens) | 3 | item B é energia (queda sem ar) |
| 2024 | q11 | FIS-0253 | Cin. › Gráficos do movimento › Área sob o gráfico | D | não | — | gráfico | obj. leitura de gráfico | 2 | área sob v × t |
| 2024 | q12 | FIS-0254 | Cin. › Queda livre e lançamento vertical › Queda livre | B | não | — | — | obj. conta | 3 | mochila solta de balão que sobe |
| 2024 | q13 | FIS-0255 | Cin. › Movimento uniforme › Velocidade relativa | C | não | — | — | obj. conta | 3 | barco no rio: descer, subir, atravessar |
| 2024 | q14 | FIS-0256 | Energia › Trabalho e potência › Rendimento | B | não | — | — | obj. conta | 3 | rendimento, "meio minuto" |
| 2024 | q15 | FIS-0257 | Est. › Equilíbrio do corpo extenso › Máquinas simples | D | não | — | figura | obj. conta | 3 | talha exponencial (roldanas móveis) |
| 2024 | f-a1 | FIS-0258 | Din. › Leis de Newton › Segunda lei (princípio fundamental) | (disc.) | não | — | — | disc. conta + diagrama | 2 | prancha a vela |
| 2024 | f-a2 | FIS-0259 | Energia › Energia mecânica e conservação › Teorema da energia cinética | (disc.) | não | — | — | disc. conta (2 itens) | 3 | trabalho do atrito e velocidade inicial |
| 2025 | q11 | FIS-0246 | Cin. › Conceitos básicos › Velocidade média | C | não | — | — | obj. conta | 2 | média de dois trechos (não é média das velocidades) |
| 2025 | q12 | FIS-0247 | Cin. › Movimento uniformemente variado › Gráficos do MUV | D | não | — | gráfico | obj. leitura de gráfico | 3 | dois ciclistas, v × t |
| 2025 | q13 | FIS-0248 | Cin. › Lançamento horizontal e oblíquo › Lançamento oblíquo | B | não | — | — | obj. conceito | 2 | aceleração do projétil |
| 2025 | q14 | FIS-0249 | Energia › Impulso e quantidade de movimento › Teorema do impulso | B | não | **sim (física)**: o gabarito (150 N) despreza o peso sem avisar; com o peso daria 180 N, que não está nas alternativas | — | obj. conta (2 etapas) | 3 | queda + impulso |
| 2025 | q15 | FIS-0250 | Energia › Energia mecânica e conservação › Conservação da energia mecânica | D | não | — | — | obj. conceito | 2 | bola que quica |
| 2025 | f-a1 | FIS-0251 | Din. › Leis de Newton › Elevadores | (disc.) | não | — | — | disc. conta + diagrama | 3 | elevador freando (Torricelli + 2ª lei) |
| 2025 | f-a2 | FIS-0252 | Energia › Colisões › Colisão elástica | (disc.) | não | — | — | disc. conta (2 itens) | 3 | sinal da velocidade; tipo de colisão |
| 2026 | q11 | FIS-0239 | Din. › Leis de Newton › Terceira lei (ação e reação) | D | não | — | — | obj. conceito | 2 | ação e reação (goiaba na mesa) |
| 2026 | q12 | FIS-0242 | Cin. › Movimento uniformemente variado › Gráficos do MUV | C | não | **sim**: a alternativa E diz "de 0 s a 8,0 s" (o gráfico está em min); lida ao pé da letra, E também é verdadeira → duas corretas | gráfico | obj. leitura de gráfico | 3 | gráfico S × t em min |
| 2026 | q13 | FIS-0240 | Cin. › Movimento circular › Aceleração centrípeta | E | não | — | — | obj. conceito | 2 | curva com velocidade de módulo constante |
| 2026 | q14 | FIS-0244 | Energia › Energia mecânica e conservação › Teorema da energia cinética | A | não | — | — | obj. conta (literal) | 3 | mesmo trabalho, massas 2:1 → raiz de 2 |
| 2026 | q15 | FIS-0243 | Est. › Equilíbrio do corpo extenso › Momento de uma força (torque) | D | não | — | figura | obj. conta | 3 | gangorra; pergunta a distância até Mariele (não até o apoio) |
| 2026 | f-a1 | FIS-0245 | Cin. › Movimento uniforme › Velocidade relativa | (disc.) | não | — | figura | disc. conta (itens) | 3 | travessia a nado, triângulo 3-4-5 |
| 2026 | f-a2 | FIS-0241 | Energia › Energia mecânica e conservação › Conservação da energia mecânica | (disc.) | não | — | — | disc. conta (2 itens) | 3 | massas diferentes, mesma velocidade; energia dissipada |

**Oficiais do Módulo I que caíram na prova do PISM II** (fonte no banco "PISM I (prova do PISM II)"; arquivos `oficiais/pism2/<ano>/dia2-fisica.md`):

| Ano | Nº | Código | Capítulo › subcapítulo › subcap. 2 | Gab. | Anulada | Erro aparente | Fig./gráf. | Tipo | Nível | Observação |
|---|---|---|---|---|---|---|---|---|---|---|
| 2016 | q14 | FIS-0469 | Cin. › Movimento circular › Aceleração centrípeta | — | **sim** | anulada: a afirmativa IV ("resultante constante") é ambígua | — | obj. afirmativas I–IV | 2 | fica de fora; se o dono quiser, gêmea correta (não existe) |
| 2016 | f-a1 | FIS-0471 | Cin. › Movimento circular › Velocidade angular | (disc.) | não | — | — | disc. conta (3 itens) | 2 | carrossel; **π = 3,14** |
| 2018 | q12 | FIS-0443 | Energia › Impulso e quantidade de movimento › Conservação do momento angular | D | não | — | — | obj. conceito | 2 | **momento angular não está na teoria do PISM I** |
| 2022 | q13 | FIS-0356 | Energia › Impulso e quantidade de movimento › Conservação do momento angular | E | não | — | — | obj. conceito | 2 | idem (salto mortal) |

**Conferência com o banco (GET `a=ler`, 04/12/2026):** os 73 códigos que existem batem com o cérebro em fonte, ano e gabarito; a FIS-0269 está no banco como anulada (gabarito vazio). Nenhuma das 77 está revisada (bloqueada). Todas as figuras citadas existem em `figuras/`.

## 2. Raio-x

### 2.1 Quantas por subcapítulo e por ano (77 da prova do PISM I)

| Capítulo › subcapítulo | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | Total | disc. |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Fundamentos › Grandezas e unidades | · | · | · | · | · | · | · | · | · | · | · | **0** | · |
| Fundamentos › Notação científica e ordem de grandeza | · | 1 | · | · | · | · | · | · | · | · | · | **1** | · |
| Fundamentos › Vetores | · | · | 1 | · | · | · | · | · | · | · | · | **1** | · |
| ***Fundamentos (total)*** | · | 1 | 1 | · | · | · | · | · | · | · | · | ***2*** | 0 |
| Cinemática › Conceitos básicos | 1 | · | · | · | 1 | 1 | · | · | · | 1 | · | **4** | · |
| Cinemática › Movimento uniforme | · | · | 1 | · | · | · | · | · | 1 | · | 1 | **3** | 1 |
| Cinemática › Movimento uniformemente variado | · | 1 | · | 2 | · | · | 1 | · | · | 1 | 1 | **6** | · |
| Cinemática › Queda livre e lançamento vertical | · | · | · | · | · | 1 | · | · | 1 | · | · | **2** | 1 |
| Cinemática › Gráficos do movimento | · | · | · | · | 1 | · | 1 | 1 | 1 | · | · | **4** | · |
| Cinemática › Lançamento horizontal e oblíquo | 2 | · | 1 | 1 | · | · | 1 | 1 | · | 1 | · | **7** | 2 |
| Cinemática › Movimento circular | · | · | · | · | · | 1 | · | · | · | · | 1 | **2** | · |
| ***Cinemática (total)*** | 3 | 1 | 2 | 3 | 2 | 3 | 3 | 2 | 3 | 3 | 3 | ***28*** | 4 |
| Dinâmica › Leis de Newton | 1 | 2 | · | · | 1 | · | · | · | 1 | 1 | 1 | **7** | 3 |
| Dinâmica › Atrito | 1 | · | · | · | · | · | · | · | · | · | · | **1** | · |
| Dinâmica › Força elástica | · | · | · | · | · | · | · | · | · | · | · | **0** | · |
| Dinâmica › Plano inclinado | · | · | · | · | · | · | · | · | · | · | · | **0** | · |
| Dinâmica › Força centrípeta | · | · | · | 1 | 1 | · | 1 | 1 | · | · | · | **4** | 1 |
| Dinâmica › Gravitação universal | · | 1 | · | · | · | · | · | 1 | · | · | · | **2** | · |
| ***Dinâmica (total)*** | 2 | 3 | · | 1 | 2 | · | 1 | 2 | 1 | 1 | 1 | ***14*** | 4 |
| Energia e momento › Trabalho e potência | 1 | · | 1 | 1 | · | 1 | 2 | · | 1 | · | · | **7** | 1 |
| Energia e momento › Energia mecânica e conservação | · | · | 1 | · | 2 | 2 | · | · | 1 | 1 | 2 | **9** | 5 |
| Energia e momento › Impulso e quantidade de movimento | · | 1 | 2 | 2 | 1 | · | 1 | 1 | · | 1 | · | **9** | 4 |
| Energia e momento › Colisões | 1 | 1 | · | · | · | 1 | · | 1 | · | 1 | · | **5** | 3 |
| ***Energia e momento (total)*** | 2 | 2 | 4 | 3 | 3 | 4 | 3 | 2 | 2 | 3 | 2 | ***30*** | 13 |
| Estática › Equilíbrio do ponto material | · | · | · | · | · | · | · | · | · | · | · | **0** | · |
| Estática › Equilíbrio do corpo extenso | · | · | · | · | · | · | · | 1 | 1 | · | 1 | **3** | 1 |
| ***Estática (total)*** | · | · | · | · | · | · | · | 1 | 1 | · | 1 | ***3*** | 1 |

Fora da tabela: Movimento circular +2 (FIS-0471 e a anulada FIS-0469) e Impulso +2 (FIS-0443 e FIS-0356, momento angular), todas da prova do PISM II.

- **Cada prova:** 5 objetivas e 2 discursivas. As 22 discursivas se concentram em Energia e momento (13), Cinemática (4), Dinâmica (4) e Estática (1).
- **Os assuntos que mais caem:** Energia mecânica (9), Impulso (9), Lançamentos (7), Leis de Newton (7) e Trabalho e potência (7) somam 39 de 77. Depois vêm MUV (6), Colisões (5) e Conceitos básicos, Gráficos e Força centrípeta (4 cada).
- **Todo ano tem:** 2 a 3 de Cinemática e 2 a 4 de Energia e momento. Estática (torque e máquinas simples) caiu em 2023, 2024 e 2026: virou fixa.
- **Níveis:** 21 de nível 2, 51 de nível 3 e 5 de nível 4 (média 2,8). Os de nível 4 são FIS-0315, FIS-0294, FIS-0278, FIS-0271 e FIS-0272.
- **Gabaritos das objetivas:** B 16, D 15, C 11, E 8, A 4. O A é raro.

### 2.2 Temas que se repetem
- **Velocidade média que não é a média das velocidades:** dois trechos ou uma parada (2016, 2020, 2025).
- **Velocidade relativa no rio e travessia** (jet ski e lancha 2018; barco que sobe e desce 2024; nado 3-4-5 em 2026, discursiva).
- **Frenagem com tempo de reação e Torricelli** (2019, 2022; elevador freando em 2025).
- **Gráfico v × t:** área = deslocamento, inclinação = aceleração (2019, 2022, 2024, 2025). Gráfico s × t: inclinação e vértice da parábola (2023, 2026). De um gráfico para o outro (2020 a × t; 2021 W × K).
- **Lançamento:** independência dos movimentos, aceleração = g sempre vertical, tempo de queda pela altura (2016, 2019, 2023, 2025).
- **Força centrípeta como resultante:** looping, lombada, pêndulo, 2 fios (2019, 2020, 2022, 2023); "não existe uma quarta força centrípeta".
- **Ação e reação:** goiaba e mesa (2026), astronauta e nave (2022), forças no balanço (2017).
- **Satélite:** a massa do satélite não muda a órbita (2017, 2023).
- **Teorema do impulso com a força média de impacto:** capacete, airbag, granizo, gota, parkour, pedra (2017, 2018, 2019, 2023, 2025). Quase sempre é preciso tirar antes a velocidade de queda por energia.
- **Energia:** conservação com e sem atrito, energia dissipada, mola do elevador, rampa da mudança, montanha-russa.
- **Trabalho:** do peso numa subida, da normal (zero), do atrito; rendimento de motor ou usina; marchas da bicicleta.
- **Colisões:** inelástica (chiclete na aranha, peixes), elástica, coeficiente de restituição com sinal (2025).

### 2.3 Estilo da banca
- **Contexto:** 75% com situação do dia a dia (Juiz de Fora, viagem ao Rio, esportes, usina de Jaguará, New Horizons, Debret). Enunciado médio de 78 palavras nas objetivas e 137 nas discursivas. Há questões de 19 a 30 palavras, só conceito (2023 q15, 2025 q13, 2025 q15, 2026 q11).
- **Constantes:** g = 10 m/s² em todas as provas (no cabeçalho ou no enunciado). Ângulos só notáveis: 30° (2018, 2023), 45° (2016, 2022), 60° (2016, 2022, 2023), com seno e cosseno dados, às vezes aproximados (sen 45° = 0,7; sen 60° = 0,87). **Nenhum π na prova do PISM I.** O π só aparece na prova do PISM II: π = 3,14 em 2016 e π = 3 no cabeçalho de 2018.
- **Unidades:** a conversão faz parte da resposta: km/h ↔ m/s (pelo menos 8 questões), cm/s e gramas (2017, 2021), ms (2021), km/min → m/s (2023), gráfico em minutos (2026), "meio minuto" (2024), litros e vazão (2019), potências de 10 e ordem de grandeza (2016, 2017, 2018).
- **Gráficos e figuras:** gráfico em 11 (14%), figura ou esquema em 30 no total. Em 2 questões as alternativas são cinco gráficos (2020 q12, 2021 q15).
- **Formato das objetivas:** "assinale a CORRETA" com cinco frases de conceito em 13; conta direta em cerca de 48; afirmativas I/II/III ou lista numerada só em 2 (2016 q11, 2017 q13; e a anulada do PISM II). Mais de um valor por alternativa ("3.000 N e 6 sacos", "(i) e (ii)") em 3 questões.
- **Discursivas:** 2 a 3 itens encadeados, **muitas vezes de dois assuntos** (lançamento + impulso, impulso + energia, energia + força média). Pedem diagrama de forças (2022, 2024, 2025) e justificativa com cálculo ("Ana está certa?", "elástica ou inelástica?"). Desde 2025 o cabeçalho avisa que a resposta sem desenvolvimento não vale.

### 2.4 Armadilhas típicas (tiradas das 220 justificativas de alternativas erradas)
- Velocidade média como média aritmética; usar só um trecho do gráfico (área parcial).
- Deslocamento × distância percorrida (2021 q14 trajetória fechada; 2026 q12).
- Posição nula confundida com velocidade nula; o sinal da aceleração pela concavidade.
- Esquecer de converter (m/s × 3,6), errar potência de 10 (ms), esquecer de dividir por g para dar a resposta "em g".
- Esquecer o peso na resultante (tração no ponto baixo; força do chão no parkour, onde o peso conta).
- A normal e o peso tratados como par de ação e reação; a força centrípeta desenhada como força a mais.
- Na velocidade relativa, subtrair quando os sentidos são opostos (e vice-versa).
- Tempo de reação esquecido ou subtraído na frenagem.
- Teorema da energia cinética: velocidade proporcional à massa em vez de à raiz (2026 q14).
- Satélite: achar que massa maior muda a velocidade ou a aceleração.
- Na gangorra, responder a distância até o apoio quando se pergunta a distância até a pessoa.

### 2.5 O que isso pede da teoria e dos exemplos dos slides
1. **Energia e momento é o capítulo de maior peso** (30 de 77, e 13 das 22 discursivas): exemplos de 2 etapas em cada parte (queda por energia → impulso; energia → atrito → distância). Mostrar o teorema do impulso com o peso na resultante e quando ele pode ser desprezado (avisar, por causa da FIS-0249).
2. **Gráficos em toda a Cinemática:** o MU e o MUV precisam de exemplos de leitura (área, inclinação, vértice, gráfico que não parte da origem, eixo em minutos), não só de conta. A parte "Gráficos do movimento" deve ter o "de um gráfico para o outro" com alternativas gráficas.
3. **Conversão de unidades como passo explícito** em todo exemplo (uma linha "÷ 3,6" ou "× 10⁻³"), porque a banca põe a resposta em outra unidade.
4. **Velocidade relativa e composição** (a parte nova do MU): barco no rio, travessia perpendicular, triângulo 3-4-5. Caiu em 2018, 2024 e 2026.
5. **Frenagem com tempo de reação** na parte de Torricelli e frenagem.
6. **Força centrípeta como resultante** (não como força nova), com diagrama: looping nos 3 pontos, lombada, pêndulo (com a velocidade vinda da energia só depois do capítulo 4), dois fios a 60°.
7. **Diagrama de forças e justificativa por escrito** nas Leis de Newton (elevador, prancha a vela), porque as discursivas pedem.
8. **Torque e roldanas no capítulo de Estática:** 3 anos seguidos de cobrança. A gangorra pede a distância "até quem".
9. **Ângulos notáveis com valor aproximado:** treinar sen 45° = 0,7 e sen 60° = 0,87 além de √2/2 e √3/2.
10. **Conceito curto:** ação e reação, inércia, aceleração do projétil, satélites. Cada parte precisa de uma "frase-armadilha" testada numa questão de conceito.

## 3. Blocos "Questões do PISM" por capítulo e sobras para as partes

**Critério:** só oficiais válidas (sem a anulada e sem a FIS-0242). Uma por tela. Cada arquivo tem cerca de 20 min, ou seja, 5 a 6 objetivas, ou 4 objetivas + 1 discursiva. Pelo menos uma questão de cada subcapítulo que tem oficial, com as mais recentes e as mais típicas primeiro. As sobras ficam para as partes. A calibragem vem dos blocos do IF, que têm 3 a 6 questões por arquivo. Nas partes, a soma da oficial que sobrou com as 10 Modelo da apostila não pode repetir questão.

### Fundamentos (2 oficiais): 1 bloco, **já pronto**
`fundamentos-pism.html` com FIS-0313 e FIS-0323. Sobras: nenhuma. Grandezas e unidades não tem oficial.

### Cinemática (28; válidas 26, mais FIS-0471 do PISM II): **3 blocos**
| Bloco | Questões (ano) |
|---|---|
| Parte 1 de 3: Conceitos básicos, MU e MUV | FIS-0246 (2025), FIS-0274 (2021), FIS-0309 (2018), FIS-0255 (2024), FIS-0268 (2022), FIS-0303 (2019) |
| Parte 2 de 3: MUV, queda livre e gráficos | FIS-0247 (2025), FIS-0254 (2024), FIS-0253 (2024), FIS-0260 (2023), FIS-0289 (2020), FIS-0279 (2021, disc.) |
| Parte 3 de 3: lançamentos e circular | FIS-0248 (2025), FIS-0261 (2023), FIS-0302 (2019), FIS-0340 (2016), FIS-0240 (2026), FIS-0275 (2021)* |

Sobras para as partes: Conceitos FIS-0341 e FIS-0288; MU FIS-0245 (disc., ideal para "Velocidade relativa e composição"); MUV FIS-0324 e FIS-0305; Gráficos FIS-0267 (se o dono mantiver); Circular FIS-0471 (disc. do PISM II, π = 3,14). Queda livre e Lançamentos ficam sem sobra válida para as partes.
**FIS-0314 e FIS-0345** (discursivas de lançamento) têm o item a de impulso ou energia, que é do capítulo 4. Proposta: levá-las para o último bloco de Energia e momento como "revisão integradora", ou usar só os itens b e c, com nota. A anulada FIS-0269 fica fora (não é preciso criar a gêmea).
*FIS-0275 só depois de resolver o código (seção 4).

### Dinâmica (14): **2 blocos**
| Bloco | Questões |
|---|---|
| Parte 1 de 2: Leis de Newton e atrito | FIS-0239 (2026), FIS-0291 (2020)*, FIS-0344 (2016), FIS-0342 (2016)*, FIS-0251 (2025, disc.) |
| Parte 2 de 2: força centrípeta e gravitação | FIS-0304 (2019), FIS-0290 (2020), FIS-0264 (2023), FIS-0326 (2017), FIS-0272 (2022, disc.) |

Sobras: Leis de Newton FIS-0325 (forças no balanço), FIS-0328 (disc.) e FIS-0258 (disc.). **FIS-0262** (tração no pêndulo) precisa da conservação da energia: proposta de ir para o bloco de Energia (ou para a parte de Conservação da energia). Força elástica e Plano inclinado não têm oficial (as partes usam só Modelo).
*Código apagado no banco: veja a seção 4.

### Energia e momento (30, mais 2 de momento angular): **4 blocos**
| Bloco | Questões |
|---|---|
| Parte 1 de 4: trabalho e potência | FIS-0256 (2024), FIS-0270 (2022), FIS-0277 (2021), FIS-0306 (2019), FIS-0343 (2016), FIS-0273 (2022, disc.) |
| Parte 2 de 4: energia mecânica | FIS-0250 (2025), FIS-0244 (2026), FIS-0278 (2021), FIS-0312 (2018), FIS-0241 (2026, disc.), FIS-0293 (2020, disc.) |
| Parte 3 de 4: impulso e quantidade de movimento | FIS-0292 (2020), FIS-0310 (2018), FIS-0327 (2017), FIS-0271 (2022), FIS-0266 (2023, disc.), FIS-0307 (2019, disc.) |
| Parte 4 de 4: colisões e questões que juntam capítulos | FIS-0276 (2021), FIS-0263 (2023), FIS-0252 (2025, disc.), FIS-0329 (2017, disc.), FIS-0262 (2023), FIS-0314 (2018, disc.) |

Sobras: Trabalho FIS-0311*; Energia FIS-0294, FIS-0280 e FIS-0259 (discursivas); Impulso FIS-0315 e FIS-0308 (discursivas) e FIS-0249 (se o dono mantiver); Colisões FIS-0346 (disc.); FIS-0345 (lançamento + energia elástica) como sobra da parte de Energia potencial ou como 7ª questão da Parte 4. FIS-0443 e FIS-0356 (momento angular) **não entram** enquanto a teoria não tiver momento angular (o dono decide se escreve a teoria ou deixa de fora).
Atenção: 3 a 4 discursivas por bloco passam de 20 min. Se o dono quiser blocos mais curtos, dá para tirar 1 discursiva de cada um e mandá-la para as sobras.

### Estática (3): **1 bloco**
FIS-0243 (2026), FIS-0257 (2024), FIS-0265 (2023, disc.). Sobras: nenhuma (as 5 partes usam só Modelo). Equilíbrio do ponto material não tem oficial.

**Somando tudo:** 11 arquivos de blocos (1 pronto). Entram 54 oficiais nos blocos e 16 vão para as sobras (fora as 4 inválidas ou em suspenso e as 2 de momento angular).

### Modelo por subcapítulo e cobertura das partes
"Lote base" é o arquivo de 10 (ou 30) questões feito para a apostila; "n1/n2/n3" são os lotes grandes de 01 e 02/11/2026; "AE" são os de `ae-portal`; "Livros" são os exercícios em sala (fonte "Modelo Livros"). Todos os códigos conferidos: **estão no banco**, com fonte "Modelo PISM I" (as de Livros com "Modelo Livros").

| Subcapítulo | Partes no cronograma | Modelo PISM I (lotes) | Livros | Oficiais que sobram | Cobre 2–4 por parte? |
|---|--:|---|--:|--:|---|
| Grandezas e unidades | 2 | 19 (só AE `grandezas-e-unidades-f1`) | 1 | 0 | sim (já usado: FIS-5028 a 5043) |
| Notação científica | 2 | 30 (base 10 + AE 20) | 3 | 0 | sim |
| Vetores | 2 | 90 (base 10, n1-a/b 60, AE 20) | 6 | 0 | sim |
| Conceitos básicos | 2 | 115 (base 10, n1 60, n2 40, AE 5) | 6 | 2 | sim |
| Movimento uniforme | **4** | 142 (base 10, n1 60, n2 40, AE 16 + velocidade relativa 16) | 17 | 1 | sim, com 2 a 3 por parte (10 da apostila + 1 oficial = 11; com 4 por parte seriam precisas 16) |
| MUV | 2 | 111 (base 30, n1 60, n2 20, AE 1) | 19 | 2 | sim |
| Queda livre | 2 | 78 (base 10, n1 60, AE 8; **sem n2**) | 4 | 0 | sim |
| Gráficos do movimento | 1 | 136 (base 10, n1 60, n2 60, AE 6) | 4 | 0–1 | sim |
| Lançamentos | 2 | 96 (base 10, n1 60, n2 20, AE 6) | 6 | 0 | sim |
| Movimento circular | 2 | 159 (base 10, n1 60, n2 60, n3 20, AE 9) | 12 | 1 | sim (**evitar as MCUV de n2/n3**: fora da teoria) |
| Leis de Newton | 2 | 173 (base 10, n1 60, n2 60, n3 40, AE 3) | 18 | 3 | sim |
| Atrito | 1 | 130 (base 10, n1 60, n2 40, AE 20) | 8 | 0 | sim |
| Força elástica | 1 | 19 (só AE, todas objetivas) | 0 | 0 | sim |
| Plano inclinado | 1 | 20 (só AE) | 3 | 0 | sim |
| Força centrípeta | 2 | 96 (base 10, n1 60, n2 20, AE 6) | 7 | 0 | sim |
| Gravitação universal | 2 | 97 (base 10, n1 60, n2 20, AE 7) | 12 | 0 | sim |
| Trabalho e potência | 2 | 113 (base 30, n1 60, n2 20, AE 3) | 10 | 1 | sim |
| Energia mecânica | 2 | 150 (base 30, n1 60, n2 60) | 17 | 3–4 | sim |
| Impulso e quantidade de movimento | 2 | 112 (base 10, n1 60, n2 40, AE 2) | 11 | 2–3 | sim (**evitar as de momento angular**, n029: fora da teoria) |
| Colisões | 2 | 148 (base 10, n1 60, n2 60, AE 18) | 8 | 1 | sim |
| Equilíbrio do ponto material | 2 | 20 (só AE) | 7 | 0 | sim |
| Equilíbrio do corpo extenso | **3** | 117 (base 10, n1 60, n2 40, AE 7) | 10 | 0 | sim, com 2 a 3 por parte (10 da apostila; com 4 por parte seriam precisas 12) |

Conclusão: com 10 Modelo na apostila por subcapítulo, todas as partes têm 2 a 4 questões sem repetir. O aperto fica só no MU (4 partes) e no Corpo extenso (3 partes), que pedem cerca de 2,5 por parte. Grandezas, Força elástica, Plano inclinado e Ponto material não têm lote base de 10: as 10 da apostila saem dos lotes AE (o cabeçalho deles diz "Gêmeas do portal do AE", mas a fonte é "Modelo PISM" e não são gêmeas de oficial, então podem ir para os slides).

## 4. Problemas

### 4.1 Anuladas
- **FIS-0269** (PISM I 2022 q13, lançamento oblíquo). Sem gêmea no banco e no cérebro (não existe nenhuma "Gêmea PISM I" de Física). Proposta: deixar fora, porque o capítulo já tem 6 de lançamentos. Se o dono quiser a ideia da perereca no bloco, é preciso criar a gêmea correta (gravar exige "pode gravar").
- **FIS-0469** (prova do PISM II 2016, Módulo I, MCU): anulada (afirmativa IV ambígua). Fica fora.

### 4.2 Com erro na prova ou duvidosas (regra do dono: com erro, trocar)
- **FIS-0242** (2026 q12, robô em Marte): a alternativa E fala "de 0 s a 8,0 s" quando o gráfico está em minutos. Lida ao pé da letra, também é verdadeira (o robô desacelera nesse intervalo): **duas corretas. Trocar** (no bloco, a MUV de gráfico fica com FIS-0247 e FIS-0303).
- **FIS-0267** (2022 q11, motoqueiro no radar): o texto diz que o radar marca 40 km/h e o gráfico começa em 10 m/s = 36 km/h. A resposta (45 km/h) não muda. **Decisão do dono:** é erro de prova (trocar) ou fica com a nota? Proposta: tirar do bloco (o bloco já tem FIS-0253 e FIS-0260 de área e de s × t) e deixar como sobra, só se o dono aprovar.
- **FIS-0249** (2025 q14, pedra que cai e para em 0,2 s): o gabarito B (150 N) é a força resultante. A força do chão, com o peso de 30 N, seria 180 N, que não está nas alternativas: a banca desprezou o peso sem avisar. **Decisão do dono.** Proposta: fora dos slides (o tema já está em FIS-0292, FIS-0310, FIS-0327, FIS-0266 e FIS-0307).
- **FIS-0274** (2021 q11): não diz que o inseto parte do repouso. Leve; a resolução já supõe v₀ = 0. Pode ficar.

### 4.3 Códigos (o mais urgente antes de montar a apostila)
- **4 oficiais com o código do cérebro apagado do banco** (limpeza R2 de 19/10/2026, `analises/2026-10-19-limpeza-banco/`), que manteve a cópia antiga:

  | Prova | Código no cérebro (apagado) | Código vivo no banco | Fonte e caminho no banco |
  |---|---|---|---|
  | 2016 q13 | FIS-0342 | FIS-0200 | "PISM", Dinâmica > Força de atrito |
  | 2018 q13 | FIS-0311 | FIS-0211 | "PISM", Trabalho, Energia e Potência > Trabalho de uma força |
  | 2020 q14 | FIS-0291 | FIS-0190 | "PISM", Dinâmica > Leis de Newton e aplicações |
  | 2021 q12 | FIS-0275 | FIS-0199 | "PISM", Dinâmica > Movimento circular e resultante centrípeta |

  Consequências: o filtro "PISM I" e a apostila não acham essas 4. Os planos do AE (`apostilas/ae/pism1/fisica/atrito.md`, `trabalho-e-potencia.md`, `movimento-circular.md`) citam códigos que não existem mais. Saídas, à escolha do dono: (a) restaurar as 4 com `importar.php?a=restaurar-repetidas` e apagar as antigas; ou (b) corrigir as antigas (fonte "PISM I", caminho novo, resolução nova) e trocar os códigos no cérebro. Qualquer uma é escrita no sistema e precisa de ordem do dono.
- **23 pares "PISM" × "PISM I"** ainda no banco (81% a 100% iguais; GET `a=repetidas&parecidas=1`). A cópia antiga, com fonte "PISM", caminho antigo e resolução curta, é de 2026-10-07. Pares: 0325/0191, 0240/0203, 0248/0180, 0250/0215, 0277/0210, 0246/0169, 0289/0174, 0249/0228, 0315/0227, 0327/0235, 0307/0231, 0314/0185, 0324/0171, 0306/0223, 0259/0201, 0310/0225, 0245/0189, 0343/0208, 0341/0166, 0329/0233, 0258/0194, 0328/0193, 0264/0207. Algumas cópias antigas estão "usadas" em listas (FIS-0180, FIS-0201, FIS-0189). Nos slides e na apostila, use sempre o código PISM I. O `notas-para-o-dono.md` do mutirão já pedia que o dono decidisse em Banco de questões > Repetidas.
- **Apostila de Física do PISM I no sistema:** o cérebro não registra a definição (diferente do IF, em que "IF/Sudeste · Física (edital novo)" foi criada pela importação). O contrato não tem rota GET para ler apostilas, então não deu para conferir quais 10 Modelo estão nela. Há duas pendências abertas sobre ela em `pendencias.md`: desmarcar Termologia e Hidrostática, e "Slides da Física do PISM I: a teoria mudou toda" (08/11/2026). **Antes dos slides:** o dono confirma (ou pede) a apostila com as 10 Modelo de cada subcapítulo e todas as oficiais válidas, e publica a edição. Também dá para criar a definição pela rota `POST a=apostila`, mas só com ordem do dono.

### 4.4 Classificação duvidosa
- **FIS-0325** (2017 q13): está em "Terceira lei", mas cobra identificar as forças no garoto que balança (diagrama). Melhor: Leis de Newton > forças, ou Força centrípeta.
- **FIS-0262** (2023 q13, Força centrípeta): precisa da conservação da energia (capítulo 4). Por isso foi para o bloco de Energia.
- **FIS-0314 e FIS-0345** (Lançamentos): o item a é de impulso ou energia (capítulo 4). Mesma solução.
- **FIS-0240** (2026 q13, curvas): está em Movimento circular. O texto fala da força que "empurra para um lado", mas a pergunta é só sobre aceleração e velocidade. Pode ficar.
- **FIS-0259** (Teorema da energia cinética): o item A é trabalho do atrito. Serve também para Trabalho.
- **FIS-0257** (Máquinas simples, no Corpo extenso): na prática é roldanas. Está certo pelo edital (descritor F10).
- **FIS-0443 e FIS-0356** (PISM II, Módulo I): momento angular não está na teoria do PISM I. Os avisos de `questoes/modelos/avisos-dono-2026-11.md` já registram que as Modelo n029 trazem a ideia no enunciado. Decisão do dono: escrever a teoria ou deixar as duas fora.

### 4.5 Subcapítulos sem nenhuma oficial
Grandezas e unidades; Força elástica; Plano inclinado; Equilíbrio do ponto material. (Com só 1: Notação científica, Vetores e Atrito.) Pela regra do PISM (só oficiais no bloco), esses subcapítulos ficam sem questão no bloco. As partes deles usam só Modelo.

### 4.6 Outros
- O pedido falava em "8 por ano (~88)"; o certo é 7 por ano (77).
- Hidrostática (capítulo 6 da apostila) não está no cronograma dos slides do PISM I e não tem oficial no PISM I (decisão: Hidrostática é do PISM II).
- Nenhuma oficial está marcada como revisada no banco; os gabaritos batem com o cérebro.
