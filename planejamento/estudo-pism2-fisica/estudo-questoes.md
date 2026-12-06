# Física do PISM II · estudo das questões oficiais (06/12/2026)

- **Data:** 06/12/2026. Estudo só de leitura: nenhuma parte criada, `cronograma.json` sem mudança, nada gravado no sistema.
- **Fontes lidas:**
  - `quarks-cerebro/apostilas/questoes/oficiais/pism2/<ano>/dia2-fisica.md` (2016 a 2026), mais as provas do PISM I e do PISM III, para achar o Módulo II que caiu nelas;
  - `apostilas/programas/fisica-pism.txt` (descritores F19 a F60);
  - `apostilas/raio-x-provas.md` (seção PISM II · Física);
  - `apostilas/pism2/fisica/plano.md` e os capítulos 6, 7 e 8;
  - `apostilas/pism1/fisica/cap06-hidrostatica-e-hidrodinamica.md`;
  - `apostilas/ae/pism2/fisica/ordem.md`;
  - os lotes Modelo em `apostilas/questoes/modelos/` (pism2, pism3, ae-portal) e as gêmeas em `questoes/gemeas/pism2/fisica/`;
  - `quarks-aulas/planejamento/cronograma.json` (`pism2/fisica`: 40 partes, sem blocos).
- **Sistema:** o Banco de questões foi consultado só para leitura (rota `importar.php?a=ler`, 54 231 questões, 12 191 de Física, e `a=repetidas`, `a=conteudos`), em 05 e 06/12/2026.

## Resumo em 10 linhas
1. Do Módulo II há **99 oficiais**: 73 na prova do PISM II (2016 a 2026) e 26 na prova do PISM III, com a fonte "PISM II (prova do PISM III)". A prova do PISM II traz ainda 4 questões do Módulo I, que ficam fora.
2. Na prova do PISM II, o Módulo II tem 7 questões por ano (5 objetivas e 2 discursivas), menos nos anos com uma questão do Módulo I.
3. Peso na prova do PISM II: Fluidos 22, Temperatura e calor 19, Gases e termodinâmica 14, Ótica 16, Oscilações e ondas só 2 (2025 e 2026).
4. **Oscilações e ondas cai na prova do PISM III:** 24 das 26 questões de lá são desse capítulo. Sem elas, o capítulo 5 não teria blocos.
5. Mais cobrados: Termodinâmica (10), Empuxo (9, sobretudo Flutuação), Acústica (9), Ondas (9), MHS (8) e Refração (7).
6. **Nenhuma oficial** em Princípios da ótica, Cor e Lentes. Só 1 em Densidade e pressão e 2 em Espelhos planos.
7. Com problema:
   - FIS-0466 anulada: a conta dá 0,93 atm e não há alternativa;
   - FIS-0321: a resposta oficial diz 2 cm, a conta certa dá 1,5 cm;
   - FIS-0502: a fórmula impressa não tem o 2π, e a UFJF aceitou as duas respostas;
   - FIS-0399: duas respostas aceitas;
   - FIS-0429: campo elétrico na forma vetorial e vetor de onda, fora do Módulo II.
   As outras 21 contas conferidas em Python batem com os gabaritos.
8. Proposta: **14 blocos "Questões do PISM"** com 84 oficiais (Fluidos 3, Temperatura e calor 3, Gases e termodinâmica 2, Ótica 3, Oscilações e ondas 3). Sobram 13 oficiais para as partes, e 2 ficam fora.
9. Modelo PISM II (sem gêmeas, sem os lotes `sala`): de 36 (Empuxo) a 160 (Ondas) por subcapítulo, o que basta para 2 a 4 questões por parte em todos. O aperto está nos subtópicos: Flutuação (7), Pressão atmosférica (6), Manômetros (4) e Instrumentos ópticos.
10. Falhas no banco:
    - 80 Modelo do portal estão com a fonte "Modelo PISM", sem o "II";
    - Instrumentos ópticos está classificado dentro de Visão humana;
    - nomes de subtópico usados nos lotes não existem na lista de conteúdos do banco;
    - o raio-x do PISM II está desatualizado.

## 1. Todas as oficiais do Módulo II

Legenda: d = discursiva; obj = objetiva; Fig. = figura, gráfico ou tabela. Capítulos e subcapítulos seguem o `cronograma.json`. No banco, os capítulos se chamam "Hidrostática e Hidrodinâmica", "Termologia", "Óptica" e "Ondulatória".

### 1.1 Prova do PISM II (73 do Módulo II)

| Ano | Nº | Código | Subcapítulo › subtópico | Gab. | Tipo | Nív. | Fig. | Observação |
|---|---|---|---|---|---|--:|---|---|
| 2016 | q11 | FIS-0466 | Gases › Lei geral | anulada | obj | 3 | – | Nenhuma alternativa certa: p₂ = 0,925 atm (conferido) |
| 2016 | q12 | FIS-0467 | Mudanças de fase › Curvas | A | obj | 3 | – | Afirmativas I a IV, "INCORRETA" |
| 2016 | q13 | FIS-0468 | Refração › Reflexão total | B | obj | 3 | – | |
| 2016 | q15 | FIS-0470 | Empuxo › Flutuação | B | obj | 3 | – | |
| 2016 | f-a2 | FIS-0472 | Pascal › Prensa hidráulica | – | d | 3 | fig | |
| 2017 | q11 | FIS-0459 | Propagação › Condução | D | obj | 2 | – | Afirmativas |
| 2017 | q12 | FIS-0460 | Mudanças de fase › Curvas | D | obj | 3 | gráf | |
| 2017 | q13 | FIS-0461 | Stevin | B | obj | 3 | gráf | |
| 2017 | q14 | FIS-0462 | Espelhos planos › Campo visual | E | obj | 4 | fig | |
| 2017 | q15 | FIS-0463 | Hidrodinâmica › Vazão | A | obj | 2 | – | |
| 2017 | f-a1 | FIS-0464 | Termodinâmica › 1ª lei | – | d | 3 | – | c_p = 1007 kJ/kg·K no quadro (erro de digitação: 1,007); a UFJF aceitou os modelos mono e diatômico (6 kJ ou 10 kJ) |
| 2017 | f-a2 | FIS-0465 | Empuxo › Flutuação (densímetro) | – | d | 3 | fig | |
| 2018 | q12 | FIS-0442 | Hidrodinâmica › Vazão | B | obj | 2 | – | |
| 2018 | q13 | FIS-0444 | Visão humana › Defeitos | A | obj | 3 | – | |
| 2018 | q14 | FIS-0445 | Refração › Reflexão total | C | obj | 3 | fig, tab | Ângulo de 42°, não notável (a prova dá sen e cos); n = 1/0,67 ≈ 1,5 |
| 2018 | q15 | FIS-0446 | Calorimetria › Trocas de calor | D | obj | 3 | tab | Calor específico em J/g·K |
| 2018 | f-a1 | FIS-0447 | Gases › Transformações (Boyle) | – | d | 3 | – | 4 itens |
| 2018 | f-a2 | FIS-0448 | Termodinâmica › Diagrama p×V | – | d | 3 | gráf | |
| 2019 | q11 | FIS-0415 | Gases › Clapeyron | C | obj | 3 | gráf | |
| 2019 | q12 | FIS-0416 | Dilatação › Linear | B | obj | 2 | – | |
| 2019 | q13 | FIS-0417 | Empuxo › Arquimedes | D | obj | 3 | – | |
| 2019 | q14 | FIS-0418 | Refração › Reflexão total | A | obj | 3 | – | |
| 2019 | q15 | FIS-0419 | Espelhos planos › Campo visual | E | obj | 4 | fig | |
| 2019 | f-a1 | FIS-0420 | Termodinâmica › 1ª lei | – | d | 3 | – | Verdadeiro ou falso justificado |
| 2019 | f-a2 | FIS-0421 | Visão humana › Defeitos (presbiopia) | – | d | 3 | – | D = 3,5 di |
| 2020 | q11 | FIS-0408 | Empuxo › Flutuação | C | obj | 3 | – | |
| 2020 | q12 | FIS-0409 | Empuxo › Arquimedes | C | obj | 4 | fig | |
| 2020 | q13 | FIS-0410 | Stevin | B | obj | 3 | fig | |
| 2020 | q14 | FIS-0411 | Termometria › Conversão | E | obj | 2 | – | |
| 2020 | q15 | FIS-0412 | Dilatação › Líquidos | A | obj | 3 | – | |
| 2020 | f-a1 | FIS-0413 | Espelhos esféricos › Gauss (convexo) | – | d | 3 | – | |
| 2020 | f-a2 | FIS-0414 | Termodinâmica › Adiabática | – | d | 4 | – | |
| 2021 | q11 | FIS-0391 | Stevin | E | obj | 3 | gráf | |
| 2021 | q12 | FIS-0392 | Refração › Snell | C | obj | 3 | fig, tab | sen θ = 0,37 dado |
| 2021 | q13 | FIS-0393 | Hidrodinâmica › Continuidade | D | obj | 3 | – | "INCORRETA" |
| 2021 | q14 | FIS-0394 | Termodinâmica › Carnot | A | obj | 3 | – | "INCORRETA" |
| 2021 | q15 | FIS-0395 | Dilatação › Linear | D | obj | 3 | fig | |
| 2021 | f-a1 | FIS-0396 | Termodinâmica › Ciclo p×V | – | d | 4 | gráf | |
| 2021 | f-a2 | FIS-0397 | Mudanças de fase › Curvas | – | d | 3 | gráf | |
| 2022 | q11 | FIS-0354 | Espelhos esféricos › Formação | A | obj | 2 | – | |
| 2022 | q12 | FIS-0355 | Termometria › Conversão | E | obj | 2 | gráf | |
| 2022 | q14 | FIS-0357 | Dilatação › Superficial e volumétrica | B | obj | 3 | – | "INCORRETA" |
| 2022 | q15 | FIS-0358 | Termodinâmica › p×V | D | obj | 4 | gráf | |
| 2022 | f-a1 | FIS-0359 | Empuxo › Flutuação | – | d | 3 | – | A resposta oficial traz 10 000 kg/m³ (erro de digitação); a conta dá 78 cestas |
| 2022 | f-a2 | FIS-0360 | Calorimetria › Capacidade térmica | – | d | 3 | gráf | O eixo começa em 1 g; 320 g |
| 2023 | q11 | FIS-0347 | Empuxo › Flutuação | D | obj | 3 | – | |
| 2023 | q12 | FIS-0348 | Propagação › Irradiação | A | obj | 2 | – | |
| 2023 | q13 | FIS-0349 | Gases › Transformações | C | obj | 3 | – | |
| 2023 | q14 | FIS-0350 | Calorimetria › Calor sensível | E | obj | 2 | – | |
| 2023 | q15 | FIS-0351 | Visão humana › Defeitos | B | obj | 3 | – | |
| 2023 | f-a1 | FIS-0352 | Espelhos esféricos › Gauss | – | d | 3 | fig | |
| 2023 | f-a2 | FIS-0353 | Termometria › Escalas | – | d | 3 | gráf | |
| 2024 | q11 | FIS-0316 | Hidrodinâmica › Continuidade | B | obj | 2 | – | |
| 2024 | q12 | FIS-0317 | Stevin | B | obj | 3 | gráf | |
| 2024 | q13 | FIS-0318 | Termodinâmica › p×V | E | obj | 3 | gráf | |
| 2024 | q14 | FIS-0319 | Refração › Reflexão total | A | obj | 3 | fig | |
| 2024 | q15 | FIS-0320 | Termodinâmica › 2ª lei | D | obj | 3 | – | A alternativa C fala de entropia |
| 2024 | f-a1 | FIS-0321 | Empuxo › Flutuação | – | d | 4 | fig | **A resposta oficial h = 2 cm está errada: h = 600 cm³ ÷ 400 cm² = 1,5 cm** (conferido) |
| 2024 | f-a2 | FIS-0322 | Dilatação › Anômala da água | – | d | 3 | – | 57,5 g |
| 2025 | q11 | FIS-0295 | Stevin | A | obj | 3 | – | Só fecha lendo como pressão total (nota no arquivo) |
| 2025 | q12 | FIS-0296 | Hidrodinâmica › Continuidade | A | obj | 2 | – | "Diâmetro de 1,0 mm²" (é área); 0,68 m/s confere |
| 2025 | q13 | FIS-0297 | Visão humana › **Instrumentos ópticos** | E | obj | 2 | – | Microscópio e luneta; a apostila põe o assunto na 7.7, Instrumentos ópticos |
| 2025 | q14 | FIS-0298 | Ondas › Reflexão, refração e difração | E | obj | 3 | – | É sobre o som (Acústica, F26) |
| 2025 | q15 | FIS-0299 | Propagação › Convecção | C | obj | 2 | – | |
| 2025 | f-a1 | FIS-0300 | Termodinâmica › 1ª lei | – | d | 3 | – | |
| 2025 | f-a2 | FIS-0301 | Pascal › Prensa hidráulica | – | d | 3 | – | |
| 2026 | q11 | FIS-0281 | Densidade e pressão | A | obj | 2 | – | |
| 2026 | q12 | FIS-0282 | Ondas › Difração | D | obj | 3 | – | Também é sobre o som |
| 2026 | q13 | FIS-0283 | Espelhos esféricos | A | obj | 3 | – | |
| 2026 | q14 | FIS-0284 | Calorimetria › Trocas de calor | E | obj | 3 | – | |
| 2026 | q15 | FIS-0285 | Termometria › Conversão | A | obj | 2 | – | |
| 2026 | f-a1 | FIS-0286 | Empuxo › Flutuação | – | d | 3 | – | |
| 2026 | f-a2 | FIS-0287 | Refração › Reflexão total | – | d | 4 | – | |

**Do Módulo I na prova do PISM II (fora destes slides):**

| Código | Ano | Assunto | Situação |
|---|---|---|---|
| FIS-0469 | 2016 | – | Anulada |
| FIS-0471 | 2016 | MCU | Duas respostas aceitas; já usada em `aulas/fisica/pism1/circular-2.html` |
| FIS-0443 | 2018 | Momento angular | Fora, por decisão de 05/12/2026 |
| FIS-0356 | 2022 | Momento angular | Fora, por decisão de 05/12/2026 |

### 1.2 Módulo II na prova do PISM III (26)

| Ano | Nº | Código | Subcapítulo › subtópico | Gab. | Tipo | Observação |
|---|---|---|---|---|---|---|
| 2016 | q01 | FIS-0493 | Refração › Índice de refração | B | obj | |
| 2016 | f-a5 | FIS-0502 | MHS › Pêndulo simples | – | d | A fórmula impressa não tem o 2π; a UFJF aceitou g = 0,25 ou ≈ 9,86 m/s² |
| 2017 | q01 | FIS-0483 | Acústica › Doppler | B | obj | v = √(2·10·1,8) = 6 m/s; f' = 432,14 Hz (conferido) |
| 2017 | f-a1 | FIS-0488 | Acústica › Cordas vibrantes | – | d | 80 m/s; 75 Hz pela inclinação do gráfico |
| 2018 | q01 | FIS-0473 | Ondas › v = λf (rádio) | E | obj | |
| 2018 | q04 | FIS-0476 | MHS › Funções horárias | B | obj | T = 2,5 s; 3,0 m/s; 7,6 m/s² (conferido) |
| 2018 | f-a2 | FIS-0479 | Acústica › Tubos sonoros | – | d | 68 Hz; L = 0,595 m |
| 2019 | f-a1 | FIS-0454 | MHS › Pêndulo (dedução) | – | d | Demonstração de T = 2π√(L/g) |
| 2019 | f-a2 | FIS-0455 | Ondas › Ondas estacionárias | – | d | |
| 2020 | q01 | FIS-0432 | Ondas › Refração (ultrassom) | A | obj | 96 mm |
| 2020 | q05 | FIS-0436 | MHS › Pêndulo (metrônomo) | E | obj | 1/8 s |
| 2020 | f-a5 | FIS-0441 | Acústica › Doppler | – | d | 30,6 m/s (conferido) |
| 2021 | q02 | FIS-0423 | MHS › Pêndulo | C | obj | Gráfico em π/2 s |
| 2021 | q04 | FIS-0425 | Ondas › Velocidade (som no ar e na água) | A | obj | 1377,5 a 1522,5 m (conferido) |
| 2021 | f-a3 | FIS-0429 | Ondas › Onda eletromagnética | – | d | **Fora do Módulo II:** expressão vetorial de E e vetor de onda |
| 2021 | f-a4 | FIS-0430 | Acústica › Tubos abertos | – | d | Literal |
| 2022 | q02 | FIS-0399 | MHS › Massa-mola | D | obj | **Duas respostas aceitas (D ou E)** |
| 2022 | q04 | FIS-0401 | Ondas › Ondas eletromagnéticas | E | obj | A resposta é a dispersão no arco-íris (cabe em Cor e refração) |
| 2022 | q05 | FIS-0402 | Acústica › Doppler | B | obj | 457 Hz (conferido) |
| 2023 | q02 | FIS-0382 | Ondas › Espectro eletromagnético | C | obj | Afirmativas I a V |
| 2023 | f-a5 | FIS-0390 | Acústica › Doppler (F1) | – | d | 1164 Hz; λ ≈ 0,51 m (conferido) |
| 2024 | f-a1 | FIS-0376 | MHS › Massa-mola | – | d | m = 4,0 kg (conferido) |
| 2024 | f-a2 | FIS-0377 | Acústica › Cordas vibrantes | – | d | λ = 60 cm; T = 3 ms |
| 2025 | q01 | FIS-0361 | Propagação › Irradiação | E | obj | σ sem o 10⁻⁸ na prova; não muda a resposta. A apostila não tem Stefan-Boltzmann, mas a questão é conceitual |
| 2025 | q04 | FIS-0364 | Acústica › Doppler da luz | E | obj | Desvio para o vermelho; a apostila não fala de Doppler da luz (vale uma "Atenção") |
| 2025 | f-a2 | FIS-0367 | MHS › Pêndulo e gravidade | – | d | T = 6 s; +0,01% (conferido) |

- **Limítrofe:** FIS-0452 (PISM III 2019 q04, física quântica, descritor PISM2-F46) não tem o campo Módulo e não entra na conta.
- **Prova do PISM I:** não tem nenhuma questão do Módulo II.
- **Conferência com o banco (05 e 06/12/2026):**
  - os 103 códigos existem, com fonte, ano, gabarito (0 = A) e nível iguais aos arquivos;
  - as anuladas estão sem gabarito;
  - 14 estão bloqueadas (todas de 2017 e de 2025);
  - nenhum par de parecidas nem cópia antiga envolve essas oficiais.

## 2. Raio-x da banca

### 2.1 Peso por capítulo e ano (prova do PISM II, só Módulo II)

| Capítulo | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | Total | + PISM III |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 1 Fluidos | 2 | 3 | 1 | 1 | 3 | 2 | 1 | 1 | 3 | 3 | 2 | **22** | 0 |
| 2 Temperatura e calor | 1 | 2 | 1 | 1 | 2 | 2 | 3 | 3 | 1 | 1 | 2 | **19** | 1 |
| 3 Gases e termodinâmica | 1 | 1 | 2 | 2 | 1 | 2 | 1 | 1 | 2 | 1 | 0 | **14** | 0 |
| 4 Ótica | 1 | 1 | 2 | 3 | 1 | 1 | 1 | 2 | 1 | 1 | 2 | **16** | 1 |
| 5 Oscilações e ondas | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | **2** | 24 |
| Total | 5 | 7 | 6 | 7 | 7 | 7 | 6 | 7 | 7 | 7 | 7 | **73** | 26 |

### 2.2 Por subcapítulo (99, com as do PISM III)

| Cap. | Subcapítulo | Partes | Oficiais | Disc. | Do PISM III |
|---|---|--:|--:|--:|--:|
| 1 | Densidade e pressão | 2 | 1 | 0 | 0 |
| 1 | Teorema de Stevin | 2 | 5 | 0 | 0 |
| 1 | Princípio de Pascal | 1 | 2 | 2 | 0 |
| 1 | Empuxo | 2 | 9 | 4 | 0 |
| 1 | Hidrodinâmica | 1 | 5 | 0 | 0 |
| 2 | Termometria | 2 | 4 | 1 | 0 |
| 2 | Dilatação térmica | 2 | 5 | 1 | 0 |
| 2 | Calorimetria | 2 | 4 | 1 | 0 |
| 2 | Mudanças de fase | 2 | 3 | 1 | 0 |
| 2 | Propagação do calor | 2 | 4 | 0 | 1 |
| 3 | Estudo dos gases | 1 | 4 (1 anulada) | 1 | 0 |
| 3 | Termodinâmica | 2 | 10 | 6 | 0 |
| 4 | Princípios da ótica | 2 | **0** | – | – |
| 4 | Cor | 1 | **0** (FIS-0401 cabe aqui) | – | – |
| 4 | Espelhos planos | 2 | 2 | 0 | 0 |
| 4 | Espelhos esféricos | 2 | 4 | 2 | 0 |
| 4 | Refração | 2 | 7 | 1 | 1 |
| 4 | Lentes | 2 | **0** | – | – |
| 4 | Visão humana (e Instrumentos) | 2 | 4 (1 de instrumentos) | 1 | 0 |
| 5 | MHS | 2 | 8 | 4 | 8 |
| 5 | Ondas | 2 | 9 | 2 | 7 |
| 5 | Acústica | 2 | 9 | 6 | 9 |

- **Mais cobrados:**
  - Termodinâmica (10, com 6 discursivas);
  - Empuxo (9, sendo 6 de Flutuação, com o densímetro, o barco e o bloco no recipiente);
  - Acústica (9, com 5 de Doppler);
  - Ondas (9);
  - MHS (8, com 5 de pêndulo);
  - Refração (7, com 5 de reflexão total e ângulo limite).
- **Todo ano:** desde 2016, cai ao menos uma questão de Fluidos. Termodinâmica falta só em 2026. Reflexão total caiu em 2016, 2018, 2019, 2024 e 2026.
- **Nível:** na prova do PISM II, 43 questões de nível 3, 20 de nível 2, 8 de nível 4 e 2 de nível 1. As de nível 4 são os campos visuais, o empuxo com figura e os ciclos p×V.
- **Gabaritos das objetivas (99):** A 16, E 15, B 14, D 11, C 9, mais 1 anulada. Não há padrão.
- **Tamanho:** a média dos enunciados das objetivas caiu de 100 a 139 palavras (2018 a 2023) para 35 em 2025 e 63 em 2026. As questões de 2025 são frases curtas.

### 2.3 Temas que se repetem
- Flutuação com fração submersa (densímetro, barco com carga máxima, bloco de 2/5 fora d'água, iceberg).
- Stevin lido num gráfico p × h, que caiu em 2017, 2021 e 2024.
- Continuidade A₁v₁ = A₂v₂ com conversão de cm² e mm² (2021, 2024, 2025) e vazão (2017, 2018).
- Prensa hidráulica em discursiva (2016, 2025).
- Conversão entre escalas, com escala inventada e gráfico (2020, 2022, 2023, 2026).
- Dilatação: linear, de líquidos e anômala da água.
- Curvas de aquecimento lidas no gráfico (2016, 2017, 2021).
- Ciclo no diagrama p×V com trabalho pela área e 1ª lei (2018, 2021, 2022, 2024), Carnot e 2ª lei.
- Reflexão total e ângulo limite. Campo visual no espelho plano, com nível 4, em 2017 e 2019. Gauss no espelho esférico em discursiva (2020, 2023).
- Defeitos da visão com vergência em dioptrias.
- Na prova do PISM III: Doppler (5), pêndulo (5), cordas e tubos (5) e v = λf com mudança de meio.

### 2.4 Estilo da banca
- **Contexto:** 69% com contexto do dia a dia, como a geladeira de Pedro, o bombeiro com cestas básicas, Maria Meitner com o laser, o metrônomo, a abelha, a Fórmula 1 em São Paulo e o termômetro de infravermelho.
- **Contas curtas,** quase sempre uma ou duas etapas. A conversão de unidades está em quase toda conta: cm² ↔ m², mm², km/h ↔ m/s, °C ↔ K, cal ↔ J e J/g·K.
- **Constantes no cabeçalho:**
  - g = 10;
  - π = 3 (2017, 2018 e 2025 do PISM III) ou 3,14 (2016 e as outras provas do PISM III);
  - 1 atm = 10⁵ Pa;
  - R = 8,3, 8,32 ou 0,082;
  - 1 cal = 4,2 J;
  - som a 340 ou 330 m/s;
  - c = 3·10⁸ m/s;
  - densidade da água 1000 kg/m³.
- **Ângulos:** só notáveis. As duas exceções vêm com os valores dados: 42° (FIS-0445, com sen e cos) e sen θ = 0,37 (FIS-0392).
- **Figuras:** 27 das 73 têm figura, gráfico ou tabela. Os gráficos lidos são p × h, T × Q, p × V, X × t e C × m.
- **Formatos:**
  - "assinale a INCORRETA" em 5 questões (FIS-0467, 0393, 0394, 0357 e 0420);
  - afirmativas I a IV em FIS-0467, 0459, 0399 e 0382;
  - "Verdadeiro ou falso justifique" em FIS-0420.
- **Discursivas:** 2 por ano, com 2 itens (A e B) de pesos iguais. Desde 2021 vem escrito "o desenvolvimento é parte integrante da resposta". Valem mais pela montagem (equilíbrio, 1ª lei, relação geométrica) do que pela conta.

### 2.5 Armadilhas típicas (tiradas das alternativas erradas)
- Confundir pressão manométrica com pressão total (FIS-0295) e esquecer a pressão atmosférica em Stevin.
- Usar a fração emersa no lugar da submersa. Achar que o empuxo depende da profundidade.
- Usar o diâmetro no lugar da área na continuidade, e achar que o fluido anda mais rápido no cano largo.
- Somar °C com K. Na dilatação, achar que o furo da chapa diminui.
- Calor latente com variação de temperatura no patamar.
- Sinal do trabalho e do calor na 1ª lei. Achar que o rendimento pode ser 100% (FIS-0320). Ciclo no sentido anti-horário.
- Inverter n₁ e n₂ no ângulo limite: a reflexão total só acontece do meio mais refringente para o menos.
- Sinal de p' e f no espelho convexo.
- Doppler: sinal + ou − no denominador e observador que também se move (FIS-0402).
- No metrônomo, de 1 a 2 é um quarto do período (FIS-0436).
- Mudança de meio: a frequência não muda (FIS-0432, FIS-0401).

### 2.6 O que isso pede dos slides
- Em Empuxo, um exemplo de flutuação com fração submersa e outro de corpo num recipiente cuja água sobe (ΔV = A·h).
- Em Stevin e Pressão atmosférica, a leitura do gráfico p × h, com a diferença entre pressão total e manométrica numa tela "Atenção".
- Em Hidrodinâmica, a conversão de área como uma linha do exemplo.
- Em Termodinâmica, o ciclo p×V com área, 1ª lei em cada trecho e rendimento. Molde de discursiva em todas as partes do capítulo 3.
- Em Refração, ângulo limite com tabela de índices e "Atenção" no sentido da luz.
- Em Espelhos planos, o campo visual com a construção geométrica (nível 4 nas duas oficiais).
- Em Ondas e Acústica, o padrão das questões do PISM III: Doppler com fonte e observador em movimento, cordas e tubos com contagem de nós e ventres, v = λf na mudança de meio.
- Frase-armadilha em cada parte, testada numa questão de conceito.

## 3. Blocos "Questões do PISM" (proposta)

Critério, como no PISM I:
- só oficiais válidas, uma por tela, com a fonte ("PISM II 2024" ou "PISM III 2021");
- de 5 a 6 por bloco, em ordem de subcapítulo;
- as questões dos blocos ficam reservadas, e as sobras vão para as partes.

Ficam fora FIS-0466 (anulada) e FIS-0429 (fora do Módulo II).

### Capítulo 1 · Fluidos: 3 blocos (18 de 22)

| Bloco | Questões |
|---|---|
| 1 de 3 | FIS-0281 (2026, densidade) · FIS-0461 (2017, Stevin) · FIS-0410 (2020, Stevin) · FIS-0391 (2021, Stevin) · FIS-0317 (2024, Stevin) · FIS-0472 d (2016, Pascal) |
| 2 de 3 | FIS-0301 d (2025, Pascal) · FIS-0470 (2016, empuxo) · FIS-0417 (2019, Arquimedes) · FIS-0409 (2020, Arquimedes) · FIS-0347 (2023, flutuação) · FIS-0465 d (2017, densímetro) |
| 3 de 3 | FIS-0408 (2020, flutuação) · FIS-0286 d (2026, flutuação) · FIS-0463 (2017, vazão) · FIS-0442 (2018, vazão) · FIS-0393 (2021, continuidade) · FIS-0316 (2024, continuidade) |

**Sobras para as partes:**
- FIS-0295 → Stevin, parte 2 (com nota de pressão total);
- FIS-0359 d → Empuxo, parte 2 (com nota do erro de digitação);
- FIS-0321 d → Empuxo, parte 2 (com a conta certa, 1,5 cm; veja a decisão 2);
- FIS-0296 → Hidrodinâmica (com nota de "diâmetro em mm²").

### Capítulo 2 · Temperatura e calor: 3 blocos (18 de 20)

| Bloco | Questões |
|---|---|
| 1 de 3 | FIS-0411 (2020) · FIS-0355 (2022) · FIS-0285 (2026) · FIS-0353 d (2023), todas de termometria · FIS-0416 (2019, linear) · FIS-0395 (2021, linear) |
| 2 de 3 | FIS-0412 (2020, líquidos) · FIS-0357 (2022) · FIS-0322 d (2024, anômala) · FIS-0446 (2018, trocas) · FIS-0350 (2023) · FIS-0360 d (2022, capacidade) |
| 3 de 3 | FIS-0284 (2026, trocas) · FIS-0467 (2016) · FIS-0460 (2017) · FIS-0397 d (2021), as três de curvas · FIS-0459 (2017, condução) · FIS-0348 (2023, irradiação) |

**Sobras:** FIS-0299 (2025, convecção) e FIS-0361 (PISM III 2025, irradiação) → Propagação do calor.

### Capítulo 3 · Gases e termodinâmica: 2 blocos (12 de 13 válidas)

| Bloco | Questões |
|---|---|
| 1 de 2 | FIS-0415 (2019, Clapeyron) · FIS-0349 (2023) · FIS-0447 d (2018, Boyle) · FIS-0358 (2022, p×V) · FIS-0318 (2024, p×V) · FIS-0448 d (2018, p×V) |
| 2 de 2 | FIS-0394 (2021, Carnot) · FIS-0320 (2024, 2ª lei) · FIS-0420 d (2019) · FIS-0414 d (2020, adiabática) · FIS-0396 d (2021, ciclo) · FIS-0300 d (2025) |

**Sobra:** FIS-0464 d (2017, volume constante) → Termodinâmica parte 1, com nota do c_p e dos dois modelos aceitos.

O bloco 2 tem 4 discursivas e é o mais longo. Se ficar pesado, troque a FIS-0300 com a FIS-0464.

### Capítulo 4 · Ótica: 3 blocos (18, todas)

| Bloco | Questões |
|---|---|
| 1 de 3 | FIS-0462 (2017) · FIS-0419 (2019), as duas de campo visual · FIS-0354 (2022) · FIS-0283 (2026) · FIS-0413 d (2020) · FIS-0352 d (2023), as quatro de espelhos esféricos |
| 2 de 3 | FIS-0468 (2016) · FIS-0493 (PISM III 2016) · FIS-0445 (2018) · FIS-0418 (2019) · FIS-0392 (2021) · FIS-0319 (2024), todas de refração |
| 3 de 3 | FIS-0287 d (2026, reflexão total) · FIS-0401 (PISM III 2022, dispersão e arco-íris) · FIS-0297 (2025, instrumentos) · FIS-0444 (2018) · FIS-0351 (2023) · FIS-0421 d (2019), as três de visão |

**Sobras:** nenhuma. Princípios, Cor, Lentes e Espelhos planos ficam só com Modelo nas partes.

Alternativa: fazer 2 blocos e deixar 6 oficiais de Refração e Visão para as partes.

### Capítulo 5 · Oscilações e ondas: 3 blocos (18 de 24 válidas, quase todas da prova do PISM III)

| Bloco | Questões |
|---|---|
| 1 de 3 | FIS-0476 (2018) · FIS-0436 (2020) · FIS-0423 (2021) · FIS-0399 (2022, duplo gabarito) · FIS-0454 d (2019) · FIS-0376 d (2024), todas de MHS |
| 2 de 3 | FIS-0473 (2018) · FIS-0432 (2020) · FIS-0425 (2021) · FIS-0382 (2023) · FIS-0298 (PISM II 2025) · FIS-0282 (PISM II 2026), todas de Ondas |
| 3 de 3 | FIS-0483 (2017) · FIS-0402 (2022) · FIS-0364 (2025) · FIS-0390 d (2023), as quatro de Doppler · FIS-0479 d (2018, tubos) · FIS-0377 d (2024, cordas) |

**Sobras:**
- FIS-0502 d (com nota do 2π) e FIS-0367 d → MHS;
- FIS-0455 d → Ondas;
- FIS-0488 d, FIS-0441 d e FIS-0430 d → Acústica.

Se o dono quiser tudo em blocos, dá um 4º bloco com essas 6.

**Total:** 14 blocos com 84 oficiais. Sobram 13 para as partes. Ficam fora 2 do Módulo II e as 4 do Módulo I. São cerca de 7 a 8 h de vídeo de blocos, contando 30 a 35 min por bloco.

### 3.1 Modelo PISM II por subcapítulo (sem gêmeas)

Lotes:
- **base:** `modelos/pism2/fisica/pism2-fisica-<sub>.md`, objetivas com erradas;
- **n1 e n2:** só desenvolvimento;
- **portal;**
- **AE:** `ae-portal/pism2/fisica`, com erradas;
- **pasta pism3:** Modelo PISM II guardado em `modelos/pism3/fisica`.

Os lotes `sala` (Modelo Livros, exercícios em sala) e Modelo IF aparecem à parte, como reserva. As 290 gêmeas (`gemeas/pism2/fisica/sala-cNN-gemeas`) foram excluídas.

| Subcapítulo | Partes | base | n1 | n2 | portal | AE | pasta pism3 | **Total Modelo PISM II** | sala | IF | Oficiais nas partes | Cobre 2 a 4 por parte? |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|
| Densidade e pressão | 2 | 10 | 40 | – | – | 14 | – | 64 | 0 | 10 | 0 | Sim. Pressão atmosférica tem só 6 |
| Teorema de Stevin | 2 | 10 | 40 | – | – | 8 | – | 58 | 0 | 10 | 1 | Sim. Manômetros e barômetros têm só 4 |
| Princípio de Pascal | 1 | 10 | 20 | – | – | 14 | – | 44 | 0 | 10 | 0 | Sim |
| Empuxo | 2 | 10 | 20 | – | – | 6 | – | 36 | 0 | 10 | 2 | Sim, mas Flutuação (o mais cobrado) tem só 7 |
| Hidrodinâmica | 1 | 10 | 40 | – | – | 19 | – | 69 | 0 | 0 | 1 | Sim |
| Termometria | 2 | 10 | 60 | 20 | – | 7 | – | 97 | 8 | – | 0 | Sim |
| Dilatação térmica | 2 | 10 | 60 | 20 | – | 10 | – | 100 | 11 | 10 | 0 | Sim |
| Calorimetria | 2 | 20 | 60 | 20 | – | 2 | – | 102 | 9 | 10 | 0 | Sim |
| Mudanças de fase | 2 | 20 | 60 | 20 | – | 13 | – | 113 | 9 | – | 0 | Sim |
| Propagação do calor | 2 | 10 | 60 | 20 | – | 2 | 10 | 102 | 3 | 14 | 2 | Sim |
| Estudo dos gases | 1 | 10 | 60 | – | – | 20 | – | 90 | 8 | – | 0 | Sim |
| Termodinâmica | 2 | 25 | 60 | 40 | – | 1 | – | 126 | 15 | 1 | 1 | Sim |
| Princípios da ótica | 2 | **0** | – | – | 20 | 20 | – | 40 | 2 | – | 0 | Sim, mas só portal e AE |
| Cor | 1 | **0** | – | – | 20 | 20 | – | 40 | 1 | – | 0 | Sim, mas só portal e AE |
| Espelhos planos | 2 | 10 | 60 | 20 | – | 20 | – | 110 | 12 | – | 0 | Sim |
| Espelhos esféricos | 2 | 10 | 60 | – | – | 4 | – | 74 | 6 | 6 | 0 | Sim |
| Refração | 2 | 10 | 60 | 40 | – | 12 | 10 | 132 | 12 | – | 0 | Sim |
| Lentes | 2 | **0** | – | – | 20 | 20 | – | 40 | 8 | – | 0 | Sim. Tirar a de equação dos fabricantes (fora do programa) |
| Visão humana | 1 | 10 | 60 | – | – | 20 | – | 63 | 2 | – | 0 | Sim |
| Instrumentos ópticos (2ª parte de Visão no cronograma; 7.7 na apostila) | 1 | – | – | – | 20 | – | – | 47 com subtópico "Instrumentos" | 4 | – | 0 | Sim, mas classificadas em Visão humana (falha 2) |
| MHS | 2 | **0** | 60 | 20 | – | 14 | 10 | 104 | 7 | – | 2 | Sim. Base com erradas só na pasta pism3 |
| Ondas | 2 | 10 | 60 | 60 | – | 0 | 30 | 160 | 14 | 14 | 1 | Sim |
| Acústica | 2 | **0** | 60 | 60 | – | 4 | 25 | 149 | 14 | 4 | 3 | Sim |

- **Onde vai faltar:** nenhum subcapítulo fica sem Modelo PISM II. O aperto está nos subtópicos que a banca cobra:
  - Flutuação: 7 Modelo para a parte que mais pede questão. Completar com Modelo IF de Empuxo, com nota.
  - Pressão atmosférica: 6.
  - Manômetros e barômetros: 4.
  - Princípios, Cor e Lentes: só portal e AE, sem o lote base de 10 com erradas. Para a resolução do professor, a explicação das alternativas erradas terá de ser escrita.
- Os 20 Modelo PISM I guardados na pasta pism2 (impulso e movimento circular) não servem aqui.
- As 176 + 1012 questões `questoes-ae-*` (autorais, curtas, do treino do AE) não servem como questão de slide.

## 4. Gabaritos conferidos com conta (Python, 06/12/2026)

| Código | Conta | Resultado | Oficial | Situação |
|---|---|---|---|---|
| FIS-0466 | 1,10·308/(293·1,25) | 0,925 atm | anulada | Confirma a anulação: nenhuma alternativa |
| FIS-0321 | 0,6·1000 cm³ ÷ (20 cm)² | **1,5 cm** | 2 cm | **Resposta oficial errada** |
| FIS-0296 | 1 mm²·680 ÷ 10 cm² | 0,68 m/s | A | Certo (lendo "diâmetro" como área) |
| FIS-0483 | 440·330/(330+6) | 432,14 Hz | B | Certo |
| FIS-0445 | 1/0,67 | 1,49 ≈ 1,5 | C (líquido 3) | Certo |
| FIS-0476 | 2π/0,8π; 0,8·3,14·1,2; (0,8·3,14)²·1,2 | 2,5 s; 3,0 m/s; 7,6 m/s² | B | Certo |
| FIS-0402 | 450·335/330 | 457 Hz | B | Certo |
| FIS-0390 | 850·340/(340 ∓ 91,7); 340/f | 1164 Hz; 0,51 m | – | Certo |
| FIS-0441 | 340·(1 − 455/500) | 30,6 m/s | – | Certo |
| FIS-0367 | 2·3·√(10/10) | 6 s | – | Certo |
| FIS-0376 | 5/((3/2)² − 1) | 4,0 kg | – | Certo |
| FIS-0425 | 1450·1,9/2; 1450·2,1/2 | 1377,5 a 1522,5 m | A | Certo |
| FIS-0502 | inclinação 4 s²/m | 0,25 ou 9,86 m/s² | as duas | Erro do enunciado, reconhecido pela UFJF |
| FIS-0464 | ΔU = (3/2)nRΔT ou (5/2)nRΔT | 6 kJ ou 10 kJ | os dois | Erro no quadro de dados (c_p) |
| FIS-0359 | 1000·2,5 − 150 = 2350 kg; ÷ 30 | 78 cestas | – | Certo; a resposta oficial tem erro de digitação |
| FIS-0399 | – | D | D ou E | Duas respostas aceitas pela UFJF |

Outras contas (FIS-0432, 0436, 0423, 0473, 0479, 0455, 0377, 0488) foram conferidas nas resoluções dos arquivos e batem.

## 5. Falhas encontradas (não corrigidas: estudo só de leitura)

1. **Fonte errada no banco:** os 80 Modelo dos lotes `-portal` estão com a fonte "**Modelo PISM**", não "Modelo PISM II". São os lotes `principios-da-optica`, `cor`, `lentes` e `instrumentos-opticos`, a partir de FIS-12155. Com isso, o filtro Modelo PISM II não os acha, e são justamente os únicos Modelo de Princípios, Cor e Lentes.
2. **Instrumentos ópticos:** o lote `instrumentos-opticos-portal` e a oficial FIS-0297 estão classificados em "Visão humana › Instrumentos ópticos". A apostila (7.7) e a lista de conteúdos do banco têm o subcapítulo próprio "Instrumentos ópticos", que só o lote `sala` usa.
3. **Subtópicos inexistentes no banco:** os lotes Modelo e o cronograma usam "Pressão atmosférica", "Manômetros e barômetros", "Peso aparente" e "Transmissão da pressão", que não estão na lista de conteúdos (`a=conteudos`). Exemplos: Densidade e pressão só tem "Densidade e massa específica" e "Pressão"; Empuxo só tem "Princípio de Arquimedes" e "Flutuação".
4. **Raio-x desatualizado** (`apostilas/raio-x-provas.md`, seção PISM II · Física):
   - conta 77 questões, incluindo as 4 do Módulo I;
   - para 2016, conta PISM2-F19 = 2 (FIS-0469 e 0471, que hoje têm descritor do PISM I);
   - chama Fluidos de "Estática e hidrostática";
   - na lista "nunca cobrado" (F20, F22, F28, F29…), ignora a prova do PISM III, que cobra F20, F22, F28 e F29 todo ano.
5. **Classificação discutível:** FIS-0298 (2025) e FIS-0282 (2026) são sobre o som (eco, difração do som, F26) e estão em "Ondas › Reflexão, refração e difração". Caberiam em Acústica.
6. **FIS-0401** (EM, resposta "dispersão no arco-íris") e **FIS-0382** (espectro) estão em Ondas. A FIS-0401 serve melhor em Cor e refração.
7. **Caminho velho:** o brief e o `apostilas/ae/pism2/fisica/ordem.md` citam a teoria de Fluidos em `pism1/fisica/cap05`. Hoje ela está em `cap06-hidrostatica-e-hidrodinamica.md`, e o `cap05` é Estática.
8. **Fora do programa no lote:** o lote Modelo de Lentes tem 1 questão de equação dos fabricantes, e o `sala` tem outra. O programa não traz essa equação, e a apostila só a cita num "saiba".
9. **Sem lote base com erradas** de Princípios, Cor, Lentes, MHS e Acústica na pasta pism2. Os de MHS e Acústica estão na pasta pism3 (Modelo PISM II guardado no lugar errado).
10. **FIS-0361:** a prova omitiu o 10⁻⁸ da constante de Stefan-Boltzmann. A resolução do banco já avisa. Não é falha do banco, só fica o registro.

## 6. Decisões do dono (cada uma com recomendação)

1. **Usar as 26 questões do Módulo II da prova do PISM III nos blocos do PISM II?**
   **Recomendação:** sim. Sem elas, Oscilações e ondas teria só 2 oficiais. A fonte aparece como "PISM III 2021".
2. **FIS-0321 (resposta oficial 2 cm, conta certa 1,5 cm).**
   **Recomendação:** usar como sobra em Empuxo parte 2, com a conta certa e uma nota ao professor sobre a resposta oficial (como a FIS-0267 do PISM I).
3. **FIS-0466 (anulada) e FIS-0429 (onda eletromagnética vetorial, fora do Módulo II).**
   **Recomendação:** as duas fora.
4. **FIS-0399 (duas respostas aceitas) e FIS-0502 (fórmula sem 2π).**
   **Recomendação:** a FIS-0399 fica no bloco, com duplo gabarito explicado (como a FIS-0242). A FIS-0502 fica como sobra em MHS, com nota do erro e só a resposta física (9,86 m/s²).
5. **Número de blocos:** 14 (3 + 3 + 2 + 3 + 3) com 84 oficiais e 13 sobras.
   **Recomendação:** aprovar. Em Ótica, a opção de 2 blocos deixa 6 oficiais para as partes.
6. **Instrumentos ópticos:** a apostila tem a 7.7 própria e o cronograma põe o assunto como 2ª parte de Visão humana.
   **Recomendação:** seguir a apostila e o banco (subcapítulo próprio, de 1 parte) e reclassificar no banco as 47 do portal e a FIS-0297. Isso é gravação no sistema e precisa da sua ordem.
7. **Corrigir no banco a fonte dos 80 Modelo do portal** para "Modelo PISM II" e criar os subtópicos que faltam (Pressão atmosférica, Manômetros e barômetros).
   **Recomendação:** sim, antes de criar as partes de Ótica e Fluidos. É gravação no sistema.
8. **Entropia e relação de Mayer** (fora dos descritores F39 a F44, mas a FIS-0320 tem alternativa de entropia e a FIS-0464 usa C_v).
   **Recomendação:** manter as duas nos slides, em telas curtas. Tirar a equação dos fabricantes das questões de Lentes.
9. **Completar Flutuação e os subtópicos magros com Modelo IF e `sala`, com nota.**
   **Recomendação:** sim, como já decidido para o PISM I.
