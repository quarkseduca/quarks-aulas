# Estudo · Questões de Literatura do PISM II para os slides

Data: 12/12/2026. Só estudo: nada foi criado nos slides, nada gravado no sistema, nenhum commit. Base: o edital mais recente (dono, 12/12/2026: "Insira somente aquilo que está no edital mais recente. O que já foi de um PISM e hoje é de outro, coloque no outro. Se não está em nenhum edital, não coloque em lugar nenhum") e as decisões da sessão principal (`DECISOES.md` da pasta de rascunho `lit2`), já aplicadas no cérebro no commit 9e5071e7 ("Literatura do PISM II só com o edital mais recente").

**Regra das questões (dono, 02/11 e 05/12/2026):** questões dos slides não precisam estar na apostila; oficiais ou Modelo do banco, do curso (na falta, de lote próximo, com nota), sempre com o código na nota. Gêmeas nunca. Nenhuma questão se repete entre partes e blocos. As dos blocos "Questões do PISM" (fim de cada capítulo, uma por tela) ficam reservadas.

**Fontes lidas:**
- As 12 provas `quarks-cerebro/apostilas/questoes/oficiais/pism2/<ano>/dia2-literatura.md` (2016 a 2027, 84 questões) e as 2 do Módulo II na prova do PISM I (`oficiais/pism1/2022` lit-a1, LIT-0034; `oficiais/pism1/2025` lit-a2, LIT-0014). Na prova do PISM III não há questão do Módulo II (raio-x, seção "PISM II · Literatura").
- O programa (`apostilas/programas/literatura-pism.txt`, Módulo II) e o raio-x (`apostilas/raio-x-provas.md`, "PISM II · Literatura").
- Os lotes Modelo: `questoes/modelos/pism2/literatura/` (19 arquivos) e os dois da pasta do PISM I com questões `Módulo: PISM II` (`pism1-literatura-realismo.md`, 10; `pism1-literatura-terceira-fase.md`, m004 e m008). Gêmeas: `questoes/gemeas/pism2/literatura/`.
- O banco (GET `importar.php?a=ler`, só leitura, cópia da Literatura feita às 01h28 de 12/12/2026): os 86 códigos existem com a mesma fonte, o mesmo ano e o mesmo gabarito do cérebro; 302 Modelo PISM II (todas no cérebro); 14 gêmeas PISM II.
- Os slides do PISM I (`aulas/literatura/pism1/`, 111 códigos LIT-) e o `cronograma.json` (`pism1/literatura`).
- Scripts desta pasta: `scripts/questoes_pism2.py` (classificação, blocos, conferência sem repetição), `scripts/modelos_pism2.py` (as 302 Modelo, cada uma com situação) e `scripts/cronograma_pism2.py` (gera `cronograma-proposta.json`).

## Resumo em 10 linhas

1. **86 oficiais**: 84 da prova de Literatura do PISM II (12 provas, 2016 a 2027; cada uma com 5 objetivas e 2 discursivas de uma pergunta só) e 2 do Módulo II na prova do PISM I. Nenhuma anulada. Os gabaritos não foram auditados (o dono: "Gabarito já está correto"); o de 2027 deve ser conferido depois dos recursos, como no PISM I.
2. **Válidas no Módulo II atual: 56** (41 objetivas e 15 discursivas). **Fora: 30**: 11 do Módulo I, 13 do Módulo III e 6 de nenhum módulo (seção 3).
3. **O banco e o cérebro já marcam 22 das 30** (6 pelo campo `Módulo:` e 16 com a etiqueta "fora do edital do PISM II", gravada hoje). **Proponho mais 8**: LIT-0223, 0225, 0226, 0152, 0153 (eixos do Módulo I), LIT-0155 (Módulo III) e LIT-0045, 0046 (Lima Barreto, Pré-Modernismo, que não está em módulo nenhum).
4. **O que mais cai (válidas):** Drummond e a poesia de 30 (20), Realismo (15, quase todo Machado), Terceira fase (7: Clarice 6, Lygia 1), Poesia contemporânea em diálogo (5), Literatura indígena (4), Bandeira (3), Gonçalves Dias (2).
5. **Desde 2025 a prova é quase toda do edital atual:** 2025 e 2027 sem nenhuma questão fora; Clarice, Eça, Lygia, Eliane Potiguara e Márcia Kambeba entram só a partir de 2025.
6. **Textos longos:** 335 palavras em média nas objetivas e 546 nas discursivas (até 1.111, LIT-0084); quase todo texto serve a 2 ou 3 questões; comparação de dois textos em cerca de 15 das 56. Os slides precisam de telas de leitura antes das questões (molde do PISM I).
7. **Blocos propostos: 7 arquivos, 40 oficiais** (Realismo e Naturalismo 2, Modernismo 4, Literatura contemporânea 1), de 5 a 6 questões, no máximo 1 discursiva por bloco. Romantismo sem bloco (só 2 oficiais, que vão para a parte). **Sobram 16 para as partes.**
8. **Modelo PISM II:** 302 no banco. **Válidas para os slides: 148** (mais 8 com ressalva), de 3 (Poesia contemporânea) a 37 (Realismo e Terceira fase) por subcapítulo. **Fora: 81** (Parnasianismo, Simbolismo, Pré-Modernismo, 2ª e 3ª geração romântica, Oswald, Mário, Tropicália, narrativa indígena) e **65 de Teoria literária** que valem no banco pelos descritores comuns, mas não têm capítulo nos slides do PISM II.
9. **Poesia contemporânea tem só 3 Modelo válidas** (as outras 7 são de Oswald, Mário e Tropicália): completar com lote próximo, com nota: LIT-0385, LIT-0396 e LIT-0401 (Modelo PISM I sobre Drummond e os anjos tortos), que são assunto do Módulo II.
10. **Nenhuma oficial válida do PISM II está nos slides do PISM I.** O PISM I usa só LIT-0082 e LIT-0224 da prova do PISM II, as duas do Módulo I.

## 1. Todas as oficiais (84 + 2)

Legenda: "Pal." = palavras do enunciado inteiro (texto-base, glossário e comando). Classificação = a do banco e do cérebro. "Situação" = onde a questão fica pelo edital atual (seção 3). "Uso" = bloco do capítulo (7.1 = capítulo 7, bloco 1) ou sobra para uma parte.

| Prova | Nº | Código | Classificação no banco (subcap. › subcap. 2) | Gab. | Tipo | Nív. | Pal. | Texto-base | Situação | Uso |
|---|---|---|---|---|---|--:|--:|---|---|---|
| PISM II 2016 | q01 | LIT-0220 | Poesia romântica › Terceira geração (condoreira) | A | obj. | 2 | 322 | Castro Alves, "O navio negreiro" (fragmentos) | **fora** (etiqueta já gravada): Módulo I | — |
| PISM II 2016 | q02 | LIT-0221 | Segunda fase (poesia) › Carlos Drummond de Andrade | D | obj. | 3 | 457 | Drummond, "A morte do leiteiro" | válida: Segunda fase (poesia) | sobra (parte) |
| PISM II 2016 | q03 | LIT-0222 | Literatura e outras artes › Intertextualidade | A | obj. | 4 | 746 | Castro Alves × Drummond ("A morte do leiteiro") | válida: Segunda fase (poesia) (descritor comum, texto do Módulo II) | sobra (parte) |
| PISM II 2016 | q04 | LIT-0223 | Figuras de linguagem › Tipo: objetiva | B | obj. | 2 | 272 | Inquérito, "Eu só peço a Deus" (rap) | **fora** proposto: Módulo I | — |
| PISM II 2016 | q05 | LIT-0224 | Literaturas africanas e afro-brasileira › Negritude na poesia brasileira | A | obj. | 3 | 274 | idem | **fora**: Módulo I (banco) | — |
| PISM II 2016 | lit-a1 | LIT-0225 | Segunda fase (poesia) › Vinicius de Moraes | — | disc. | 3 | 689 | Vinicius de Moraes, crônica "Os tristes descaminhos" | **fora** proposto: Módulo I | — |
| PISM II 2016 | lit-a2 | LIT-0226 | Segunda fase (poesia) › Vinicius de Moraes | — | disc. | 4 | 673 | idem | **fora** proposto: Módulo I | — |
| PISM II 2017 | q01 | LIT-0213 | Segunda fase (poesia) › Carlos Drummond de Andrade | B | obj. | 2 | 402 | Drummond, "Eu, etiqueta" | válida: Segunda fase (poesia) | bloco 10.3 |
| PISM II 2017 | q02 | LIT-0214 | Segunda fase (poesia) › Carlos Drummond de Andrade | D | obj. | 2 | 411 | idem | válida: Segunda fase (poesia) | bloco 10.3 |
| PISM II 2017 | q03 | LIT-0215 | Segunda fase (poesia) › Carlos Drummond de Andrade | C | obj. | 2 | 400 | idem | válida: Segunda fase (poesia) | bloco 10.3 |
| PISM II 2017 | q04 | LIT-0216 | Realismo › Machado de Assis | A | obj. | 3 | 348 | Machado, *Memórias póstumas*, cap. II "O emplasto" | válida: Realismo | bloco 7.1 |
| PISM II 2017 | q05 | LIT-0217 | Realismo › Machado de Assis | E | obj. | 2 | 354 | idem | válida: Realismo | bloco 7.1 |
| PISM II 2017 | lit-a1 | LIT-0218 | Primeira fase › Oswald de Andrade | — | disc. | 3 | 260 | Oswald, *Memórias sentimentais de João Miramar* | **fora** (etiqueta já gravada): Módulo III | — |
| PISM II 2017 | lit-a2 | LIT-0219 | Primeira fase › Oswald de Andrade | — | disc. | 4 | 256 | idem | **fora** (etiqueta já gravada): Módulo III | — |
| PISM II 2018 | q01 | LIT-0197 | Segunda fase (poesia) › Murilo Mendes | C | obj. | 3 | 281 | Murilo Mendes, "O poeta futuro" × Drummond, "Mãos dadas" | válida: Segunda fase (poesia) | bloco 10.3 |
| PISM II 2018 | q02 | LIT-0198 | Segunda fase (poesia) › Carlos Drummond de Andrade | A | obj. | 2 | 271 | idem ("Mãos dadas") | válida: Segunda fase (poesia) | bloco 10.3 |
| PISM II 2018 | q03 | LIT-0199 | Segunda fase (poesia) › Carlos Drummond de Andrade | C | obj. | 3 | 281 | idem (os dois) | válida: Segunda fase (poesia) | bloco 10.3 |
| PISM II 2018 | q04 | LIT-0200 | Realismo › Machado de Assis | D | obj. | 3 | 665 | Machado, *Dom Casmurro*, cap. IX "A ópera" | válida: Realismo | bloco 7.1 |
| PISM II 2018 | q05 | LIT-0201 | Realismo › Machado de Assis | B | obj. | 3 | 665 | idem | válida: Realismo | bloco 7.1 |
| PISM II 2018 | lit-a1 | LIT-0202 | Romance de 30 › Graciliano Ramos | — | disc. | 3 | 776 | Graciliano, *Vidas secas*, "Contas" | **fora**: Módulo III (banco) | — |
| PISM II 2018 | lit-a2 | LIT-0203 | Romance de 30 › Graciliano Ramos | — | disc. | 4 | 780 | idem | **fora**: Módulo III (banco) | — |
| PISM II 2019 | q01 | LIT-0172 | Poesia romântica › Terceira geração (condoreira) | D | obj. | 2 | 437 | Castro Alves, "O navio negreiro", parte III | **fora** (etiqueta já gravada): Módulo I | — |
| PISM II 2019 | q02 | LIT-0173 | Poesia romântica › Terceira geração (condoreira) | C | obj. | 3 | 431 | idem | **fora** (etiqueta já gravada): Módulo I | — |
| PISM II 2019 | q03 | LIT-0174 | Poesia romântica › Terceira geração (condoreira) | A | obj. | 3 | 476 | idem | **fora** (etiqueta já gravada): Módulo I | — |
| PISM II 2019 | q04 | LIT-0175 | Primeira fase › Mário de Andrade | D | obj. | 2 | 215 | Mário, *Macunaíma* | **fora** (etiqueta já gravada): Módulo III | — |
| PISM II 2019 | q05 | LIT-0176 | Primeira fase › Mário de Andrade | B | obj. | 3 | 219 | idem | **fora** (etiqueta já gravada): Módulo III | — |
| PISM II 2019 | lit-a1 | LIT-0177 | Realismo › Machado de Assis | — | disc. | 3 | 677 | Machado, *Memórias póstumas*, cap. XXI "O almocreve" | válida: Realismo | sobra (parte) |
| PISM II 2019 | lit-a2 | LIT-0178 | Realismo › Machado de Assis | — | disc. | 4 | 670 | idem | válida: Realismo | sobra (parte) |
| PISM II 2020 | q01 | LIT-0165 | Primeira fase › Oswald de Andrade | A | obj. | 2 | 62 | Oswald, "Erro de português" | **fora** (etiqueta já gravada): Módulo III | — |
| PISM II 2020 | q02 | LIT-0166 | Primeira fase › Ronald de Carvalho | A | obj. | 3 | 199 | Ronald de Carvalho, "Brasil" | **fora** (etiqueta já gravada): Módulo III | — |
| PISM II 2020 | q03 | LIT-0167 | Realismo › Machado de Assis | E | obj. | 3 | 148 | Machado, *Memórias póstumas*, "Óbito do autor" (comando NÃO) | válida: Realismo | bloco 7.1 |
| PISM II 2020 | q04 | LIT-0168 | Segunda fase (poesia) › Carlos Drummond de Andrade | A | obj. | 2 | 89 | Drummond, "Ausência" (comando NÃO) | válida: Segunda fase (poesia) | bloco 10.2 |
| PISM II 2020 | q05 | LIT-0169 | Romance de 30 › Graciliano Ramos | D | obj. | 4 | 189 | Bosi sobre *São Bernardo* | **fora**: Módulo III (banco) | — |
| PISM II 2020 | lit-a1 | LIT-0170 | Realismo › Machado de Assis | — | disc. | 3 | 412 | Machado, *Memórias póstumas*, cap. LXX "D. Plácida" | válida: Realismo | sobra (parte) |
| PISM II 2020 | lit-a2 | LIT-0171 | Realismo › Machado de Assis | — | disc. | 3 | 415 | idem | válida: Realismo | sobra (parte) |
| PISM II 2021 | q01 | LIT-0149 | Primeira fase › Manuel Bandeira | B | obj. | 2 | 107 | Bandeira, "Momento num café" (comando NÃO) | válida: Primeira fase | bloco 10.1 |
| PISM II 2021 | q02 | LIT-0150 | Primeira fase › Manuel Bandeira | D | obj. | 2 | 122 | idem | válida: Primeira fase | bloco 10.1 |
| PISM II 2021 | q03 | LIT-0151 | Simbolismo › Alphonsus de Guimaraens | C | obj. | 2 | 128 | Alphonsus, "Ismália" (comando NÃO) | **fora** (etiqueta já gravada): nenhum módulo | — |
| PISM II 2021 | q04 | LIT-0152 | Literatura e outras artes › Intertextualidade | E | obj. | 3 | 577 | "Ismália" × Emicida, "Ismália" (rap) | **fora** proposto: Módulo I | — |
| PISM II 2021 | q05 | LIT-0153 | Literatura e outras artes › Intertextualidade | E | obj. | 3 | 653 | idem (o rap e o mito de Ícaro) | **fora** proposto: Módulo I | — |
| PISM II 2021 | lit-a1 | LIT-0154 | Romance de 30 › Jorge Amado | — | disc. | 3 | 874 | Jorge Amado, *Capitães da Areia* | **fora**: Módulo III (banco) | — |
| PISM II 2021 | lit-a2 | LIT-0155 | Literatura e outras artes › Intertextualidade | — | disc. | 3 | 856 | Baco Exu do Blues × *Capitães da Areia* | **fora** proposto: Módulo III | — |
| PISM II 2022 | q01 | LIT-0115 | Segunda fase (poesia) › Carlos Drummond de Andrade | C | obj. | 2 | 217 | Drummond, "Poema de sete faces" (CORRETO) | válida: Segunda fase (poesia) | bloco 10.1 |
| PISM II 2022 | q02 | LIT-0116 | Segunda fase (poesia) › Carlos Drummond de Andrade | B | obj. | 2 | 193 | idem (comando NÃO) | válida: Segunda fase (poesia) | bloco 10.1 |
| PISM II 2022 | q03 | LIT-0117 | Segunda fase (poesia) › Carlos Drummond de Andrade | A | obj. | 2 | 192 | idem | válida: Segunda fase (poesia) | bloco 10.1 |
| PISM II 2022 | q04 | LIT-0118 | Poesia contemporânea › Poesia modernista e produção contemporânea | D | obj. | 3 | 324 | Torquato Neto, "Let's play that" × "Poema de sete faces" | válida: Poesia contemporânea | bloco 11.1 |
| PISM II 2022 | q05 | LIT-0119 | Poesia contemporânea › Poesia modernista e produção contemporânea | C | obj. | 2 | 291 | idem | válida: Poesia contemporânea | bloco 11.1 |
| PISM II 2022 | lit-a1 | LIT-0120 | Primeira fase › Oswald de Andrade | — | disc. | 3 | 83 | Oswald, "Balada do Esplanada" | **fora** (etiqueta já gravada): Módulo III | — |
| PISM II 2022 | lit-a2 | LIT-0121 | Primeira fase › Mário de Andrade | — | disc. | 3 | 248 | Mário, "O trovador" | **fora** (etiqueta já gravada): Módulo III | — |
| PISM I 2022 | lit-a1 | LIT-0034 | Terceira fase › Clarice Lispector | — | disc. | 3 | 644 | Affonso Romano de Sant'Anna sobre Clarice | válida: Terceira fase | sobra (parte) |
| PISM II 2023 | q01 | LIT-0108 | Versificação › Rima | C | obj. | 2 | 154 | Mario Quintana, "Da felicidade" (rima rica e pobre) | válida: Segunda fase (poesia) (descritor comum, texto do Módulo II) | sobra (parte) |
| PISM II 2023 | q02 | LIT-0109 | Segunda fase (poesia) › Mario Quintana | B | obj. | 2 | 64 | idem | válida: Segunda fase (poesia) | sobra (parte) |
| PISM II 2023 | q03 | LIT-0110 | Segunda fase (poesia) › Murilo Mendes | A | obj. | 3 | 108 | Murilo Mendes, "Reflexão n.º 1" | válida: Segunda fase (poesia) | sobra (parte) |
| PISM II 2023 | q04 | LIT-0111 | Poesia romântica › Segunda geração (ultrarromântica) | D | obj. | 2 | 120 | Álvares de Azevedo, "Minha desgraça" | **fora** (etiqueta já gravada): nenhum módulo | — |
| PISM II 2023 | q05 | LIT-0112 | Poesia romântica › Segunda geração (ultrarromântica) | B | obj. | 3 | 129 | idem | **fora** (etiqueta já gravada): nenhum módulo | — |
| PISM II 2023 | lit-a1 | LIT-0113 | Poesia romântica › Primeira geração (indianista e nacionalista) | — | disc. | 4 | 361 | Gonçalves Dias, "Deprecação" (com Machado, "Instinto de nacionalidade") | válida: Poesia romântica | sobra (parte) |
| PISM II 2023 | lit-a2 | LIT-0114 | Poesia romântica › Primeira geração (indianista e nacionalista) | — | disc. | 3 | 361 | idem (ponto de vista) | válida: Poesia romântica | sobra (parte) |
| PISM II 2024 | q01 | LIT-0078 | Segunda fase (poesia) › Carlos Drummond de Andrade | A | obj. | 3 | 193 | Drummond, "Igual-desigual" | válida: Segunda fase (poesia) | bloco 10.2 |
| PISM II 2024 | q02 | LIT-0079 | Segunda fase (poesia) › Carlos Drummond de Andrade | D | obj. | 2 | 198 | idem | válida: Segunda fase (poesia) | bloco 10.2 |
| PISM II 2024 | q03 | LIT-0080 | Primeira fase › Manuel Bandeira | B | obj. | 4 | 84 | Bandeira, "Irene no céu" | válida: Primeira fase | sobra (parte) |
| PISM II 2024 | q04 | LIT-0081 | Literaturas africanas e afro-brasileira › Negritude na poesia brasileira | E | obj. | 3 | 218 | Bandeira × Cristiane Sobral, "Papo reto" | válida: Poesia contemporânea | bloco 11.1 |
| PISM II 2024 | q05 | LIT-0082 | Literaturas africanas e afro-brasileira › Negritude na poesia brasileira | B | obj. | 3 | 171 | Cristiane Sobral, "Papo reto" | **fora**: Módulo I (banco) | — |
| PISM II 2024 | lit-a1 | LIT-0083 | Parnasianismo › Características | — | disc. | 3 | 541 | Gullar, crônica "Drummond, uma parte de mim" (o Parnasianismo) | **fora** (etiqueta já gravada): nenhum módulo | — |
| PISM II 2024 | lit-a2 | LIT-0084 | Segunda fase (poesia) › Carlos Drummond de Andrade | — | disc. | 4 | 1111 | Gullar × Ailton Krenak sobre Drummond | válida: Segunda fase (poesia) | bloco 10.2 |
| PISM II 2025 | q01 | LIT-0057 | Segunda fase (poesia) › Carlos Drummond de Andrade | E | obj. | 2 | 269 | Drummond, "Melro" (tradução de "Blackbird") | válida: Segunda fase (poesia) | bloco 10.2 |
| PISM II 2025 | q02 | LIT-0058 | Poesia contemporânea › Concretismo e Tropicália | B | obj. | 3 | 338 | Caetano Veloso, "Um índio" (comando NÃO) | válida: Literatura indígena | bloco 11.1 |
| PISM II 2025 | q03 | LIT-0059 | Terceira fase › Clarice Lispector | D | obj. | 3 | 516 | Clarice, "Amor" | válida: Terceira fase | bloco 10.4 |
| PISM II 2025 | q04 | LIT-0060 | Terceira fase › Clarice Lispector | B | obj. | 3 | 674 | "Amor" + texto sobre epifania | válida: Terceira fase | bloco 10.4 |
| PISM II 2025 | q05 | LIT-0061 | Terceira fase › Clarice Lispector | B | obj. | 3 | 654 | "Amor" × Beauvoir (Sísifo) | válida: Terceira fase | bloco 10.4 |
| PISM II 2025 | lit-a1 | LIT-0062 | Literatura indígena › Poesia indígena | — | disc. | 3 | 319 | Eliane Potiguara, "Em memória ao índio Chico Sólon" | válida: Literatura indígena | bloco 11.1 |
| PISM II 2025 | lit-a2 | LIT-0063 | Poesia romântica › Primeira geração (indianista e nacionalista) | — | disc. | 4 | 459 | Gonçalves Dias, "Marabá" × Eliane Potiguara, "Brasil" | válida: Literatura indígena | sobra (parte) |
| PISM I 2025 | lit-a2 | LIT-0014 | Realismo › Machado de Assis | — | disc. | 4 | 442 | Machado, *Memórias póstumas*, "O vergalho" (Prudêncio) | válida: Realismo | bloco 7.1 |
| PISM II 2026 | q01 | LIT-0043 | Realismo › Eça de Queirós | D | obj. | 3 | 302 | Eça, "Civilização" | válida: Realismo | bloco 7.2 |
| PISM II 2026 | q02 | LIT-0044 | Figuras de linguagem › Tipo: objetiva | C | obj. | 2 | 277 | idem (figura) | válida: Realismo (descritor comum, texto do Módulo II) | bloco 7.2 |
| PISM II 2026 | q03 | LIT-0045 | Pré-Modernismo › Lima Barreto | E | obj. | 3 | 452 | Lima Barreto, "Congresso Pan-Planetário" | **fora** proposto: nenhum módulo (Pré-Modernismo) | — |
| PISM II 2026 | q04 | LIT-0046 | Pré-Modernismo › Lima Barreto | D | obj. | 3 | 447 | idem | **fora** proposto: nenhum módulo (Pré-Modernismo) | — |
| PISM II 2026 | q05 | LIT-0047 | Segunda fase (poesia) › Carlos Drummond de Andrade | A | obj. | 3 | 258 | Drummond, "A montanha pulverizada" × charge | válida: Segunda fase (poesia) | bloco 10.2 |
| PISM II 2026 | lit-a1 | LIT-0048 | Terceira fase › Lygia Fagundes Telles | — | disc. | 3 | 647 | Lygia, "A caçada" × cartum | válida: Terceira fase | bloco 10.4 |
| PISM II 2026 | lit-a2 | LIT-0049 | Poesia contemporânea › Poesia modernista e produção contemporânea | — | disc. | 4 | 855 | Chico César, "Reis do agronegócio" × Bandeira, "O cacto" | válida: Poesia contemporânea | sobra (parte) |
| PISM II 2027 | q01 | LIT-1205 | Literatura e sociedade › Literatura e exclusão social | E | obj. | 3 | 492 | Solano Trindade, "Tem gente com fome" × Bandeira, "O bicho" | válida: Poesia contemporânea | bloco 11.1 |
| PISM II 2027 | q02 | LIT-1206 | Terceira fase › Clarice Lispector | B | obj. | 3 | 392 | Clarice, *A hora da estrela* × canção "Boca de lobo" | válida: Terceira fase | bloco 10.4 |
| PISM II 2027 | q03 | LIT-1207 | Terceira fase › Clarice Lispector | A | obj. | 3 | 386 | idem | válida: Terceira fase | bloco 10.4 |
| PISM II 2027 | q04 | LIT-1208 | Realismo › Eça de Queirós | C | obj. | 3 | 530 | Eça, "Singularidades de uma rapariga loura" | válida: Realismo | bloco 7.2 |
| PISM II 2027 | q05 | LIT-1209 | Realismo › Características | D | obj. | 2 | 671 | Realismo × Romantismo (gabarito D) | válida: Realismo | bloco 7.2 |
| PISM II 2027 | lit-a1 | LIT-1210 | Literatura indígena › Poesia indígena | — | disc. | 3 | 259 | Márcia Wayna Kambeba, "Índio eu não sou" | válida: Literatura indígena | sobra (parte) |
| PISM II 2027 | lit-a2 | LIT-1211 | Realismo › Machado de Assis | — | disc. | 3 | 553 | Machado, "O alienista" | válida: Realismo | bloco 7.2 |

**Conferência no banco (GET `a=ler`, 12/12/2026):** os 86 códigos existem com fonte, ano e gabarito iguais aos do cérebro. Fontes: 78 "PISM II", 4 "PISM III (prova do PISM II)" (LIT-0202, 0203, 0169, 0154), 2 "PISM I (prova do PISM II)" (LIT-0224, 0082) e 2 "PISM II (prova do PISM I)" (LIT-0034, 0014). Revisadas (bloqueadas): as 7 de 2022, as 7 de 2024 (0078 a 0084), a LIT-0062 e as 7 de 2026. Gêmeas PISM II: só as 14 de 2027 (LIT-1235 a LIT-1248, gêmeas de LIT-1205 a LIT-1211).

## 2. Raio-x das 56 válidas

| Subcapítulo dos slides | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | Total | disc. |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 6.1 Poesia romântica (Gonçalves Dias) | · | · | · | · | · | · | · | 2 | · | · | · | · | 2 | 2 |
| 7.1 Realismo (Machado e Eça) | · | 2 | 2 | 2 | 3 | · | · | · | · | 1\* | 2 | 3 | 15 | 6 |
| 10.1 Primeira fase (Bandeira) | · | · | · | · | · | 2 | · | · | 1 | · | · | · | 3 | 0 |
| 10.2 Segunda fase (Drummond, Murilo, Quintana) | 2 | 3 | 3 | · | 1 | · | 3 | 3 | 3 | 1 | 1 | · | 20 | 1 |
| 10.4 Terceira fase (Clarice, Lygia) | · | · | · | · | · | · | 1\* | · | · | 3 | 1 | 2 | 7 | 2 |
| 11.1 Poesia contemporânea (diálogo) | · | · | · | · | · | · | 2 | · | 1 | · | 1 | 1 | 5 | 1 |
| 11.4 Literatura indígena (e Marabá × Potiguara) | · | · | · | · | · | · | · | · | · | 3 | · | 1 | 4 | 3 |
| **Válidas por ano** | 2 | 5 | 5 | 2 | 4 | 2 | 6 | 5 | 5 | 8 | 5 | 7 | **56** | **15** |
| Fora, na prova do PISM II | 5 | 2 | 2 | 5 | 3 | 5 | 2 | 2 | 2 | 0 | 2 | 0 | 30 | |

\*Da prova do PISM I (LIT-0014, 2025; LIT-0034, 2022).

- **Níveis:** 18 de nível 2, 30 de nível 3, 8 de nível 4 (média 2,8). **Gabaritos das 41 objetivas válidas:** B 10, A 9, D 9, C 8, E 5.
- **Autores sugeridos do Módulo II:** Drummond (16 questões; 2016 a 2026, quase todo ano), Machado (11), Clarice (6), Bandeira (3 sozinho e 3 em diálogo), Eça (4, só 2026 e 2027), Gonçalves Dias (3), Eliane Potiguara (2), Lygia (1, 2026). Fora da lista e no Módulo II: Murilo Mendes (2), Mario Quintana (2), Torquato Neto (2, em diálogo com Drummond), Márcia Kambeba (1), Cristiane Sobral, Chico César e Solano Trindade (em diálogo com Bandeira), Caetano ("Um índio").
- **Virada:** até 2023 a prova misturava escolas (Castro Alves, Álvares, Alphonsus, Oswald, Mário, Graciliano, Jorge Amado); em 2025 e 2027 todas as 14 questões são do edital atual e entram autoras, Eça e poesia indígena.
- **Estilo:** comando NÃO em 5 válidas (LIT-0167, 0168, 0149, 0116, 0058); "transcreva e justifique" e "compare" nas discursivas (0062, 0063, 0049, 0084); texto de apoio teórico junto do literário (Beauvoir, texto sobre epifania, Bosi, Sant'Anna, Machado crítico, Krenak); charge e cartum em 2026 (LIT-0047, 0048).
- **O que isso pede dos slides** (igual ao PISM I): telas de leitura antes das questões (texto em `.texto-base`, uma coluna até ~20 versos, duas colunas até ~350 palavras, acima disso duas telas); questões do mesmo texto seguidas; quadro "Texto 1 × Texto 2: tema, quem fala, recurso" nas questões de comparação; molde de discursiva de uma pergunta com a "Resposta esperada (UFJF)" e o critério do Quarks, que o cérebro já traz.

## 3. Fora do Módulo II, só pelos descritores comuns e o que já está gravado

### 3.1 Fora (30)

| Destino | Códigos | Por quê | Situação no cérebro e no banco (12/12/2026) |
|---|---|---|---|
| **Módulo I** | LIT-0224, LIT-0082 | rap do Inquérito e Cristiane Sobral: negritude na poesia brasileira | `Módulo: PISM I` (o PISM I já usa as duas) |
| Módulo I | LIT-0220, LIT-0172, LIT-0173, LIT-0174 | Castro Alves, "O navio negreiro": negritude, autor sugerido do Módulo I | etiqueta gravada |
| Módulo I (proposta) | LIT-0223 | "photoshop social" no rap do Inquérito, o mesmo texto da LIT-0224 | **sem etiqueta** |
| Módulo I (proposta) | LIT-0225, LIT-0226 | crônica de Vinicius sobre os miseráveis da estrada: é "representações da pobreza na prosa" e a crônica é gênero do Módulo I; Vinicius só como autor | **sem etiqueta** |
| Módulo I (proposta) | LIT-0152, LIT-0153 | "Ismália" de Alphonsus (nenhum módulo) só como ponto de partida; a pergunta é sobre o rap de Emicida (racismo, "pele alva e pele alvo"): negritude | **sem etiqueta** |
| **Módulo III** | LIT-0202, LIT-0203, LIT-0169, LIT-0154 | Graciliano e Jorge Amado (romance de 30) | `Módulo: PISM III` |
| Módulo III | LIT-0218, LIT-0219, LIT-0165, LIT-0120 | Oswald (autor sugerido do Módulo III; vanguardas) | etiqueta gravada |
| Módulo III | LIT-0175, LIT-0176, LIT-0121 | Mário (*Macunaíma*, "O trovador": projetos de identidade nacional) | etiqueta gravada |
| Módulo III | LIT-0166 | Ronald de Carvalho, "Brasil": o país idealizado (identidade nacional) | etiqueta gravada |
| Módulo III (proposta) | LIT-0155 | rap de Baco Exu do Blues × *Capitães da Areia*: "romance regionalista e diálogos em diferentes linguagens"; a irmã LIT-0154 já é PISM III | **sem etiqueta** |
| **Nenhum módulo** | LIT-0151 | Simbolismo (Alphonsus) | etiqueta gravada |
| Nenhum | LIT-0111, LIT-0112 | segunda geração romântica (Álvares de Azevedo) | etiqueta gravada |
| Nenhum | LIT-0083 | a resposta é o Parnasianismo (Gullar critica a poesia de "anjos e estrelas") | etiqueta gravada |
| Nenhum (proposta) | LIT-0045, LIT-0046 | Lima Barreto, Pré-Modernismo: saiu do PISM III em 24/11/2026 por não estar no programa e não é Módulo II | **sem etiqueta** |

### 3.2 Válidas só pelos descritores comuns
O plano do PISM II diz: "autores de outros módulos só como exemplo de forma dos descritores comuns, nunca como assunto". Por isso:
- **Ficam** (o texto central é do Módulo II): LIT-0222 (Castro Alves × "A morte do leiteiro": personagens subalternos; Drummond é o eixo), LIT-0044 (figura de linguagem em "Civilização", de Eça), LIT-0108 (rima rica e pobre em Quintana) e as comparações com texto contemporâneo LIT-0081, 0049, 1205, 0118, 0119, 0084 (são o próprio eixo "em diálogo com a produção contemporânea").
- **LIT-0058** ("Um índio", Caetano): Caetano é autor sugerido do Módulo III e a classificação do banco é "Concretismo e Tropicália", mas as alternativas tratam da representação do indígena na canção (profecia, estereótipo, extermínio, sabedoria): é o eixo "povos indígenas na poesia" (canção como gênero em interface). Fica, com nota. A Modelo parecida (LIT-0685, "mistura antropofágica") é sobre a Tropicália e fica fora.
- **Saem** (o texto e o assunto são de outro módulo, a questão só usa um descritor comum): LIT-0223, 0225, 0226, 0152, 0153, 0155, 0045, 0046. Mesmo que o dono prefira mantê-las "pelo descritor", elas não cabem em nenhum capítulo dos slides do PISM II, porque a Teoria literária está nos slides do PISM I.

### 3.3 Para o PISM I (sugestão, não faz parte deste trabalho)
As 9 do Módulo I na prova do PISM II que o PISM I não usa (LIT-0220, 0172, 0173, 0174, Castro Alves; 0223, rap; 0225, 0226, Vinicius; 0152, 0153, Emicida) podem reforçar a parte "Poesia romântica" do PISM I (que tem só a LIT-0008) e as de negritude e pobreza. Se entrarem, mudar no banco o módulo delas para PISM I.

## 4. Blocos "Questões do PISM" e sobras para as partes

**Critério** (o do PISM I): só oficiais válidas, uma por tela, com as telas de leitura antes; 5 ou 6 por arquivo (o texto pede leitura); questões que dividem o texto ficam juntas; as recentes e as mais típicas primeiro; questão de comparação vai para o capítulo do texto mais novo (o diálogo com a produção contemporânea é 11.1). Não há ordem do acompanhamento (AE) para Literatura: capítulos na ordem da apostila (6, 7, 10, 11). Conferido em script: 40 nos blocos e 16 nas sobras, as 56 uma vez só.

### Romantismo (cap. 6): sem bloco
Só duas oficiais (LIT-0113 e LIT-0114, "Deprecação", 2023, as duas discursivas, mesmo texto): vão juntas para a parte 2 de Poesia romântica. Igual ao PISM I, que também ficou sem bloco de Romantismo.

### Realismo e Naturalismo (cap. 7): 2 blocos

| Bloco | Questões | Disc. | Telas de leitura (estimativa) |
|---|---|--:|---|
| **Parte 1 de 2**: Machado, o narrador | LIT-0167 (2020 q03, NÃO), LIT-0216 (2017 q04), LIT-0217 (2017 q05), LIT-0200 (2018 q04), LIT-0201 (2018 q05), LIT-0014 (PISM I 2025 lit-a2) | 1 | 5 ("A ópera" tem 665 palavras: 2 telas) |
| **Parte 2 de 2**: Eça e os contos realistas | LIT-0043 (2026 q01), LIT-0044 (2026 q02), LIT-1208 (2027 q04), LIT-1209 (2027 q05), LIT-1211 (2027 lit-a2) | 1 | 5 ("Singularidades": 2 telas) |

Naturalismo não tem oficial própria; só a LIT-1208 (determinismo hereditário) treina o Naturalismo. A LIT-1209 compara Realismo e Romantismo (gabarito D; corrigido em 12/12/2026).

### Modernismo (cap. 10): 4 blocos

| Bloco | Questões | Disc. | Telas de leitura |
|---|---|--:|---|
| **Parte 1 de 4**: ruptura e subjetividade (Bandeira e o "Poema de sete faces") | LIT-0149 (2021 q01, NÃO), LIT-0150 (2021 q02), LIT-0115 (2022 q01), LIT-0116 (2022 q02, NÃO), LIT-0117 (2022 q03) | 0 | 2 (poemas curtos) |
| **Parte 2 de 4**: Drummond, o eu e o mundo | LIT-0078 (2024 q01), LIT-0079 (2024 q02), LIT-0168 (2020 q04, NÃO), LIT-0057 (2025 q01), LIT-0047 (2026 q05, com charge), LIT-0084 (2024 lit-a2) | 1 | 5 (a crônica de Gullar e o texto de Krenak: 3 telas) |
| **Parte 3 de 4**: Drummond e Murilo, a poesia e o tempo presente | LIT-0213, LIT-0214, LIT-0215 (2017, "Eu, etiqueta"), LIT-0197, LIT-0198, LIT-0199 (2018, "O poeta futuro" × "Mãos dadas") | 0 | 3 |
| **Parte 4 de 4**: Clarice e Lygia | LIT-0059, LIT-0060, LIT-0061 (2025, "Amor"), LIT-1206, LIT-1207 (2027, *A hora da estrela*), LIT-0048 (2026 lit-a1, "A caçada") | 1 | 6 a 7 (prosa longa) |

### Literatura contemporânea (cap. 11): 1 bloco

| Bloco | Questões | Disc. | Telas de leitura |
|---|---|--:|---|
| **Questões do PISM** (arquivo único): diálogos e vozes indígenas | LIT-0118 (2022 q04), LIT-0119 (2022 q05), LIT-0081 (2024 q04), LIT-1205 (2027 q01), LIT-0058 (2025 q02, NÃO), LIT-0062 (2025 lit-a1) | 1 | 5 (o "Poema de sete faces" volta, com nota "texto já visto no bloco 1 do Modernismo") |

Por que um bloco só: as outras válidas do capítulo são discursivas (LIT-0049, LIT-0063, LIT-1210) e, sem elas, as partes de Poesia contemporânea e de Literatura indígena ficariam sem oficial (Poesia contemporânea tem só 3 Modelo válidas). Alternativa, se o dono preferir dois blocos: Parte 1 de 2 (0118, 0119, 0081, 1205, 0049) e Parte 2 de 2 (0058, 0062, 0063, 1210, 0113), esta com 4 discursivas.

**Somando:** 7 arquivos de bloco, **40 oficiais** (5 discursivas). Romantismo sem bloco.

### Sobras para as partes (16)

| Parte | Oficiais | Observação |
|---|---|---|
| Poesia romântica · Parte 2 | LIT-0113, LIT-0114 (2023, "Deprecação", disc.) | o indianismo e o ponto de vista ("quem fala") |
| Realismo · Parte 2 | LIT-0177, LIT-0178 (2019, "O almocreve", disc.) | ironia e problema social; texto de 677 palavras (2 telas) |
| Realismo · Parte 3 | LIT-0170, LIT-0171 (2020, "D. Plácida", disc.) | exploração dos mais fracos e crítica ao amor romântico |
| Primeira fase · Parte 2 | LIT-0080 (2024 q03, "Irene no céu") | o poema volta no bloco da Literatura contemporânea (LIT-0081), com nota |
| Segunda fase (poesia) · Parte 2 | LIT-0221 (2016 q02, "A morte do leiteiro"), LIT-0222 (2016 q03, × Castro Alves) | mesmo texto; Castro Alves só como contraste |
| Segunda fase (poesia) · Parte 4 | LIT-0108, LIT-0109 (2023, Quintana), LIT-0110 (2023, Murilo) | poemas curtos |
| Terceira fase · Parte 2 | LIT-0034 (PISM I 2022, lit-a1, Sant'Anna sobre Clarice) | "a borda do abismo" |
| Poesia contemporânea · Parte 2 | LIT-0049 (2026 lit-a2, Chico César × "O cacto") | natureza, denúncia e memória |
| Literatura indígena · Parte 2 | LIT-1210 (2027 lit-a1, Kambeba), LIT-0063 (2025 lit-a2, "Marabá" × Potiguara) | as duas discursivas do eixo; a 0063 fecha a comparação indianismo × voz indígena |

As Partes 1 e 4 do Realismo, a Naturalismo, a Primeira fase 1, as Segunda fase 1 e 3, as Terceira fase 1 e 3, a Poesia contemporânea 1, a Literatura indígena 1 e a Poesia romântica 1 ficam só com Modelo (seção 5).

## 5. Modelo PISM II por subcapítulo

As 302 Modelo PISM II do banco, cada uma com situação em `scripts/modelos_pism2.py` (o script confere que nenhuma ficou de fora e que nenhuma se repete). "Válidas" = texto e assunto do Módulo II. Todas as objetivas têm `--- erradas`.

| Subcapítulo dos slides | Válidas (obj./disc.) | Códigos válidos | Com ressalva (só se faltar, com nota) |
|---|---|---|---|
| 6.1 Poesia romântica | 14 (10/4) | LIT-0473 a 0482 (lote poesia-romântica, 1ª geração: "Canção do exílio", "Leito de folhas verdes", "Canção do Tamoio", "I-Juca-Pirama", "O canto do Piaga"); LIT-1138 (Gêneros, "Canção do exílio"); LIT-1169, 1171, 1177 (Obras indicadas, Gonçalves Dias) | LIT-0888, 0892 (Versificação, "Ainda uma vez, adeus!": Gonçalves Dias fora do eixo indígena) |
| 7.1 Realismo | 37 (27/10) | LIT-0418 a 0427 menos a 0425 (lote realismo); LIT-0848 a 0857 (Modelo PISM II na pasta do PISM I); LIT-1158 a 1161, 1172, 1173 (Obras indicadas); LIT-1141, 1146 (Gêneros: *Dom Casmurro*, "Missa do galo"); LIT-1183, 1185, 1191, 1193, 1196 (Elementos: *Dom Casmurro*, "Missa do galo", "O enfermeiro", *Brás Cubas*); LIT-0825 (Figuras, "O espelho"); LIT-0695, 0697, 0700, 0701 (Outras artes: "Cantiga de esponsais", "A ópera", *Capitu*, "Um homem célebre") | LIT-0425 (Iracema × Marcela), LIT-0897 (soneto de Machado), LIT-1145 (história do romance), LIT-1148 (crônica de Machado) |
| 7.2 Naturalismo | 7 (5/2) | LIT-1118 a 1121, 1133 (Literatura e sociedade: determinismo, *O cortiço*); LIT-0819 (Figuras, *O cortiço*); LIT-0699 (Outras artes, *O cortiço*, disc.) | — |
| 10.1 Primeira fase | 11 (8/3) | LIT-0625 a 0632 (lote primeira-fase, Bandeira: "Irene no céu", "Pneumotórax", "Momento num café", "O cacto"); LIT-1165, 1167, 1168 (Obras indicadas) | — (a LIT-0632 compara com "Lembrança de morrer", de Álvares: contraste, serve) |
| 10.2 Segunda fase (poesia) | 32 (31/1) | LIT-0318 a 0347 (Drummond 14, Cecília 6, Vinicius 5, Murilo 5; todas objetivas); LIT-1166, 1176 (Obras indicadas; a 1176 é a única discursiva Modelo do subcapítulo) | — (a LIT-0337 usa Bilac como contraste de Cecília: serve) |
| 10.4 Terceira fase | 37 (26/11) | LIT-0663 a 0672 (lote terceira-fase); LIT-0731, 0735 (Modelo PISM II na pasta do PISM I); LIT-1098 a 1117 (lote "Autoria feminina e diversidade": 20 de Lygia e Clarice × Lygia); LIT-1162 a 1164, 1174, 1175 (Obras indicadas) | — |
| 11.1 Poesia contemporânea | **3 (3/0)** | LIT-0686 (Drummond × Adélia), LIT-0688 (Drummond × Chico César), LIT-0689 (três anjos) | lote próximo: LIT-0385 (Gullar lê Drummond), LIT-0396 (anjo torto × "Anjos tronchos"), LIT-0401 (disc., Torquato × Drummond): Modelo PISM I, a 0396 e a 0401 com a etiqueta "fora do edital do PISM I"; são assunto do Módulo II (seção 7, decisão 4) |
| 11.4 Literatura indígena | 7 (5/2) | LIT-0958, 0960, 0961, 0963, 0965, 0967 (lote literatura-indígena); LIT-1170 (Obras indicadas) | LIT-0962 (Carta de Caminha × Kambeba), LIT-0964 (*O guarani* × Graça Graúna) |

**Fora (81):**
- nenhum módulo: 2ª geração romântica LIT-0483 a 0491 (9), Parnasianismo LIT-0868 a 0877 (10), Simbolismo LIT-0878 a 0887 (10), **Pré-Modernismo LIT-0808 a 0817 (10, sem etiqueta: seção 6)**;
- Módulo I: 3ª geração e Luiz Gama LIT-0492 a 0502 (11);
- Módulo III: Oswald e Mário LIT-0603 a 0624 (22); Poesia contemporânea LIT-0683 ("luxo/lixo"), 0684 (Oswald, "3 de maio"), 0685 ("Um índio" antropofágico), 0687 ("Pronominais" × Racionais), 0690 (disc., "Escapulário"), 0691 (disc., "O trovador" e a Tropicália), 0692 (disc., "Ode ao burguês" × Chico César) (7, **sem etiqueta**); narrativa de autoria indígena LIT-0959 (Krenak) e 0966 (Munduruku) (2, **sem etiqueta**).

**Teoria literária (65), fora dos slides do PISM II:** os lotes de Gêneros, Elementos, Versificação, Figuras, Outras artes e Literatura e sociedade do PISM II valem no banco pelos descritores comuns, mas a Teoria literária está nos slides do PISM I. 43 usam texto de fora do Módulo II (Bilac, Cruz e Sousa, Alphonsus, Castro Alves, Casimiro, Álvares, Mário, Oswald, Lima Barreto, Graciliano, *O Ateneu*, Alencar, *Senhora*, negritude) e 22 usam texto do Quarks, sem autor. Os que têm texto do Módulo II já estão na tabela acima (Machado, *O cortiço*, Gonçalves Dias).

**Cobertura:** todos os subcapítulos têm Modelo para 2 a 3 questões por parte, menos **Poesia contemporânea** (3 válidas para 2 partes: completar com o lote próximo acima) e **Segunda fase** (só 1 discursiva Modelo).

## 6. Códigos a evitar nos slides do PISM II

- **Gêmeas PISM II:** LIT-1235 a LIT-1248.
- **Oficiais fora** (seção 3.1): LIT-0220, 0172, 0173, 0174, 0223, 0224, 0225, 0226, 0152, 0153, 0082 (Módulo I); 0202, 0203, 0169, 0154, 0155, 0218, 0219, 0165, 0120, 0175, 0176, 0121, 0166 (Módulo III); 0151, 0111, 0112, 0083, 0045, 0046 (nenhum).
- **Modelo fora** (seção 5): LIT-0483 a 0502, 0603 a 0624, 0683, 0684, 0685, 0687, 0690, 0691, 0692, 0808 a 0817, 0868 a 0887, 0959, 0966; e as 65 de Teoria literária listadas em `scripts/modelos_pism2.py`.
- **Já usadas no PISM I** (não repetir se um dia entrarem aqui): LIT-0082 e LIT-0224.

## 7. Conferência com o PISM I

`aulas/literatura/pism1/` tem 111 códigos LIT-: 72 "PISM I", 37 "Modelo PISM I" e 2 "PISM I (prova do PISM II)" (LIT-0082, no bloco 3 da Literatura contemporânea, e LIT-0224). As duas são do Módulo I. **Nenhuma oficial válida do PISM II e nenhuma Modelo PISM II aparece nos slides do PISM I.** O `cronograma.json` (`pism1/literatura`) também só tem a LIT-0082 da prova do PISM II.

## 8. Falhas encontradas (não corrigidas: estudo só de leitura)

1. **Pré-Modernismo sem etiqueta:** LIT-0045 e LIT-0046 (Lima Barreto, PISM II 2026) e as 10 Modelo do lote `pism2-literatura-pre-modernismo.md` (LIT-0808 a 0817) não receberam "fora do edital do PISM II", embora o Pré-Modernismo não esteja em módulo nenhum (saiu do PISM III em 24/11/2026). O registro de 12/12/2026 diz que as 78 etiquetas cobrem "Parnasianismo, Simbolismo, Primeira fase › Oswald, Mário e Ronald de Carvalho, Poesia romântica › 2ª e 3ª geração": o Pré-Modernismo ficou esquecido.
2. **Modelo PISM II de Poesia contemporânea e Literatura indígena com assunto do Módulo III, sem etiqueta:** LIT-0683, 0684, 0685, 0687, 0690, 0691, 0692 (Concretismo, Tropicália, Oswald, Mário) e LIT-0959, 0966 (narrativa de autoria indígena). No PISM I as equivalentes (Concretismo e Tropicália) já têm "fora do edital do PISM I".
3. **Oficiais sem etiqueta** que proponho tirar (seção 3.1): LIT-0223, 0225, 0226, 0152, 0153 (Módulo I) e LIT-0155 (Módulo III).
4. **Teoria do Portal do PISM II ainda com assunto de fora:** `portal/lit10` ("A ruptura modernista") mantém o parágrafo do grupo Verde-Amarelo, da Antropofagia e de Ronald de Carvalho, que treina a LIT-0166 (agora fora) e é eixo do Módulo III; `portal/lit03` tem 5 blocos de Parnasianismo e Simbolismo ("A arte pela arte", "A emoção contida e os críticos", "O soneto e a chave de ouro", "Sugerir, não nomear", "Corpo e alma no poema simbolista"); `portal/lit05`, Vanguardas, Antropofagia e Tropicália; `portal/lit06`, Lima Barreto, *Vidas secas* e Negritude. Pela regra do plano do PISM II ("autores de outros módulos só como exemplo de forma, nunca como assunto"), esses blocos são assunto. Não atrapalham os slides (este plano não os usa), mas seguem na trilha.
5. **`portal/lit09/triagem.md`** diz "nenhuma oficial do PISM II sobre este item" (Lygia), mas a LIT-0048 (2026, "A caçada") é oficial do PISM II sobre Lygia.
6. **Lygia classificada em dois lugares:** as 20 Modelo de Lygia estão no banco em "Literatura contemporânea › Autoria feminina e diversidade" (subcapítulo do eixo do Módulo I), mas a apostila e a oficial LIT-0048 põem Lygia em "Modernismo › Terceira fase". Já está em `pendencias.md` para a trilha (pism2-lit-09); falta o mesmo para as questões.
7. **Modelo PISM I que é assunto do Módulo II:** LIT-0385 (Gullar sobre a poesia de Drummond), LIT-0396 (Drummond × Caetano) e LIT-0401 (Torquato × Drummond). Pela regra "o que é de outro PISM vai para lá", deveriam ser Modelo PISM II (as duas últimas já estão com "fora do edital do PISM I").

## 9. Decisões do dono (cada uma com recomendação)

1. **As 8 oficiais sem etiqueta** (LIT-0223, 0225, 0226, 0152, 0153, 0155, 0045, 0046). **Recomendação:** fora dos slides do PISM II e etiquetar "fora do edital do PISM II"; as do Módulo I e III, com o módulo trocado no banco.
2. **Pré-Modernismo** (2 oficiais e 10 Modelo). **Recomendação:** etiquetar como as outras escolas fora de todos os módulos.
3. **Romantismo sem bloco; as duas de "Deprecação" na parte 2 de Poesia romântica.** **Recomendação:** aceitar (igual ao PISM I).
4. **Poesia contemporânea com 3 Modelo.** **Recomendação:** usar LIT-0385, 0396 e 0401 como lote próximo, com nota, e depois mudar o módulo delas no banco para PISM II.
5. **Literatura contemporânea com 1 bloco** (as discursivas indígenas nas partes). **Recomendação:** aceitar; a alternativa com dois blocos tem 4 discursivas num deles.
6. **LIT-0058 ("Um índio") válida pelo eixo indígena**, apesar de Caetano ser do Módulo III. **Recomendação:** manter, com nota.
7. **Gabarito de 2027** (LIT-1205 a 1209 nos blocos). **Recomendação:** conferir com o definitivo da COPESE antes de gravar o bloco 2 do Realismo e o 4 do Modernismo.
