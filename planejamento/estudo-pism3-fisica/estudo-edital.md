# Física do PISM III · estudo do edital, da apostila e das partes (07/12/2026)

- **Data:** 07/12/2026. Estudo só de leitura: nenhuma parte criada, `cronograma.json` sem mudança, nada gravado no sistema.
- **Fontes lidas:** `apostilas/programas/fisica-pism.txt` (Módulo III, págs. 80 a 82 do PDF da COPESE, descritores [61] a [84]) e `programas/fisica.md`; `apostilas/ae/pism3/fisica/ordem.md` e as 14 unidades do AE; `apostilas/pism3/fisica/plano.md`, `cap09-eletricidade.md`, `cap10-magnetismo.md`, `cap11-fisica-moderna.md`, `CORRECOES-APOSTILA-PORTAL.md` e `portal/CRONOGRAMA.md`; `quarks-aulas/planejamento/cronograma.json` (`pism3/fisica`, `pism2/fisica`, `pism1/fisica`); slides de Física do IF, do PISM I e do PISM II e seus `animacoes-*.js`.
- **Medida:** script `/tmp/claude-0/s/833791140277/scratchpad/fis3/medir.py` (palavras do texto de cada bloco `Teoria:`, caixas `::: exemplo`, linhas `[IMAGEM:`); proposta e conferência de cobertura em `/tmp/claude-0/s/833791140277/scratchpad/fis3/propor.py`.

## Resumo em 10 linhas
1. **Teoria vigente:** os três `cap*.md` de `apostilas/pism3/fisica/`, na versão de 23/11/2026 ("apostila só com o edital": a teoria do livro de base de 08/11/2026, com 109 blocos, menos os cortes do dono e com as correções achadas pela Teoria do Portal). São **106 blocos**, 63,6 mil palavras, 121 exemplos e 127 figuras, já regravados e revisados no sistema (pendências de 23/11/2026). A Teoria do Portal (`portal/fis06` a `fis18`, 13 itens, 187 blocos) é o material do Portal, não a apostila: não é fonte dos slides.
2. **Programa:** 24 descritores ([61] a [84]) em 5 tópicos: Eletrostática, Eletricidade, Energia elétrica, Eletromagnetismo, Física quântica e relatividade. **Todos têm teoria.** Física nuclear e análise dimensional não estão no edital (confirmado) e não estão na apostila.
3. **Ordem:** a da apostila e do AE de 08/11/2026 bate (Carga, Coulomb, Campo e potencial, Capacitores; Corrente, Potência, Associação, Instrumentos, Geradores, Kirchhoff; Campo magnético, Força magnética, Indução, Corrente alternada; Relatividade, Quântica).
4. **Cronograma atual:** 26 partes, feito antes da teoria nova; ordem antiga (Geradores antes de Potência, Instrumentos no fim), sem Leis de Kirchhoff nem Corrente alternada e transformadores; 5 dos 52 tópicos com nome que não existe mais; **59 dos 106 blocos sem parte**.
5. **Proposta: 56 partes** em 4 capítulos (Eletrostática 16, Eletricidade 17, Magnetismo e eletromagnetismo 13, Física moderna 10), cada bloco da apostila em exatamente uma parte (conferido por script). Média de 1 135 palavras e 2,2 exemplos por parte.
6. Régua: Física do PISM I deu 1 108 palavras e 2,2 exemplos por parte (66,5 mil palavras, 60 partes); Física do PISM II deu 912 e 1,7 (68,4 mil, 75 partes). A proposta fica na régua do PISM I.
7. **Versão enxuta: 54 partes** (juntar Campo e potencial 5 e 6, e Corrente 2 e 3). **Versão folgada: 61** (dividir as 5 partes mais longas, acima de 1 450 palavras: Carga 1, Coulomb 2, Força magnética 4, Relatividade 2 e Física quântica 4).
8. Capítulos: os 4 volumes do AE (o tópico "Energia elétrica" do edital fica dentro de Magnetismo e eletromagnetismo, como no AE).
9. Além do programa que ficou na apostila (manter com nota, como nos estudos anteriores): ponte de Wheatstone, capacitor em circuito, correntes de Foucault, energia relativística (caíram em oficiais do PISM III e o dono manteve), e ainda capacitância de condutor isolado e condutores ligados, associação de geradores, origem do magnetismo nos materiais, relatividade de Galileu e Newton.
10. Falhas fora dos slides (só listadas, seção 6): o AE do 3º ano aponta a teoria com a numeração antiga em 6 unidades e cita 11 exemplos que não existem na apostila vigente; Kirchhoff e Corrente alternada continuam "a escrever" no AE.

## 1. Programa × AE × apostila × cronograma atual
| Descritor | Objeto | Apostila (teoria vigente) | Unidade do AE | Cronograma atual |
|---|---|---|---|---|
| [61] cargas, eletrização, conservação e quantização | Cargas elétricas | 9.1 Carga e eletrização (7 blocos) | carga-e-eletrizacao | 2 partes |
| [62] isolantes e condutores | Cargas elétricas | 9.1 (Condutores e isolantes) | carga-e-eletrizacao | idem |
| [63] lei de Coulomb | Lei de Coulomb | 9.2 Lei de Coulomb (4) | lei-de-coulomb | 2 partes |
| [64] campo elétrico | Campo elétrico | 9.3 Campo e potencial elétrico (5 primeiros blocos) | campo-e-potencial-eletrico | 2 partes para 9.3 inteiro |
| [65] potencial, ddp, energia potencial | Potencial; energia potencial | 9.3 (6 últimos blocos) | idem | idem |
| [66] capacitância e dielétrico qualitativo | Capacitores; dielétricos | 9.4 Capacitores (8 primeiros blocos) | capacitores | 2 partes |
| [67] conservação de carga e energia em associações de capacitores | Capacitores | 9.4 (série e paralelo); 9.10 Capacitor em circuito | capacitores | idem |
| [68] corrente, potência, resistência e resistividade | Corrente; resistência | 9.5 Corrente e resistores (4); 9.6 Potência e energia elétrica (3) | corrente-e-resistores; potencia-e-energia-eletrica | 2 + 2 partes |
| [69] resistores e associações simples, lei de Ohm | Lei de Ohm | 9.5; 9.7 Associação de resistores (5) | associacao-de-resistores | 2 partes |
| [70] circuitos de corrente contínua | Circuitos elétricos | 9.8 Instrumentos (5); 9.9 Geradores e receptores (7); 9.10 Leis de Kirchhoff (6) | instrumentos-de-medida; geradores-e-receptores; leis-de-kirchhoff **(a escrever)** | 1 + 1 parte; Kirchhoff sem parte |
| [71] corrente alternada qualitativa | Noções de corrente alternada | 10.4 Corrente alternada e transformadores (5) | corrente-alternada-e-transformadores **(a escrever)** | meia parte em Indução |
| [72] campos de ímãs, cargas em movimento e Terra | Indução magnética | 10.1 Campo magnético (4 primeiros blocos) | campo-magnetico | 2 partes para 10.1 |
| [73] Biot-Savart e Ampère qualitativos (fio e espira) | Biot-Savart; Ampère | 10.1 (4 últimos blocos) | campo-magnetico | idem |
| [74] [76] força de Lorentz | Força de Lorentz | 10.2 Força magnética (2 primeiros blocos) | forca-magnetica | 2 partes para 10.2 |
| [75] [77] força entre fios paralelos qualitativa | Força de Lorentz | 10.2 (Força entre fios paralelos) | forca-magnetica | sem tópico |
| [78] fluxo, fem, Faraday e Lenz | Fluxo; Faraday e Lenz | 10.3 Indução eletromagnética (6) | inducao-eletromagnetica | 1 parte e meia |
| [79] transformadores e motores qualitativos | Faraday e Lenz | 10.2 Motor elétrico; 10.4 Transformadores e Transmissão | forca-magnetica; corrente-alternada-e-transformadores | meia parte cada |
| [80] radiação eletromagnética, efeito fotoelétrico | Comportamento corpuscular da luz | 11.2 Física quântica (7 primeiros blocos) | fisica-quantica | 2 partes para 11.2 |
| [81] dualidade partícula-onda | Dualidade | 11.2 (Dualidade onda-partícula) | idem | idem |
| [82] níveis de energia e transições no modelo de Bohr | Bohr; espectros | 11.2 (Bohr, níveis, espectros) | idem | idem |
| [83] simultaneidade, dilatação, contração | Relatividade restrita | 11.1 Relatividade (5 primeiros blocos) | relatividade | 2 partes para 11.1 |
| [84] massa e energia na relatividade | Relatividade restrita | 11.1 (Equivalência massa-energia; Energia relativística) | idem | idem |

- **Lacunas (programa sem teoria): nenhuma.**
- **Fora do edital, fora da apostila (confirmado):** física nuclear (radioatividade, fissão, fusão, meia-vida: o programa de Química é que cobra radioatividade) e análise dimensional.
- **Ondas, MHS e Acústica** caem na prova do PISM III, mas são do Módulo II: já estão nos slides da Física do PISM II (com as 26 oficiais da prova do PISM III, `planejamento/questoes-pism2.md`). Não entram aqui.

## 2. Medida da apostila vigente (106 blocos)
| Subcapítulo | Blocos | Palavras | Exemplos | Figuras | Partes (1 150 pal.) |
|---|---|---|---|---|---|
| 9.1 Carga e eletrização | 7 | 3907 | 5 | 7 | 3.4 → **3** |
| 9.2 Lei de Coulomb | 4 | 2847 | 8 | 6 | 2.5 → **2** |
| 9.3 Campo e potencial elétrico | 11 | 5799 | 14 | 12 | 5.0 → **6** |
| 9.4 Capacitores | 10 | 4939 | 7 | 8 | 4.3 → **5** |
| 9.5 Corrente e resistores | 4 | 2740 | 6 | 10 | 2.4 → **3** |
| 9.6 Potência e energia elétrica | 3 | 1954 | 6 | 2 | 1.7 → **2** |
| 9.7 Associação de resistores | 5 | 3417 | 6 | 8 | 3.0 → **3** |
| 9.8 Instrumentos de medida | 5 | 2282 | 6 | 6 | 2.0 → **2** |
| 9.9 Geradores e receptores | 7 | 4594 | 12 | 8 | 4.0 → **4** |
| 9.10 Leis de Kirchhoff | 6 | 3282 | 5 | 8 | 2.9 → **3** |
| 10.1 Campo magnético | 8 | 4811 | 6 | 14 | 4.2 → **4** |
| 10.2 Força magnética | 7 | 4668 | 6 | 9 | 4.1 → **4** |
| 10.3 Indução eletromagnética | 6 | 3326 | 4 | 5 | 2.9 → **3** |
| 10.4 Corrente alternada e transformadores | 5 | 2662 | 3 | 6 | 2.3 → **2** |
| 11.1 Relatividade | 7 | 4932 | 10 | 7 | 4.3 → **4** |
| 11.2 Física quântica | 11 | 7415 | 17 | 11 | 6.4 → **6** |
| **Total** | **106** | **63 575** | **121** | **127** | **56** |

Caixas na Eletricidade (cap09): 75 exemplos, 30 atenção, 19 definição, 18 fundamental, 12 fórmula, 11 dica (resposta discursiva), 10 resumo, 4 unidades, 3 saiba, 2 passo.

## 3. Lista de partes proposta (56)
Ordem da apostila e do AE. Cada parte cobre os blocos listados, inteiros (tópicos = títulos dos blocos). JSON pronto em `cronograma-proposto.json` (mesmo formato do `cronograma.json`; `pism` vazio, a preencher com os blocos do estudo das questões).

| # | Capítulo | Subcapítulo | Parte | Blocos da apostila (= tópicos) | Palavras | Ex. | Fig. |
|---|---|---|---|---|---|---|---|
| 1 | Eletrostática | 9.1 Carga e eletrização | 1 de 3 | Carga elétrica / Quantização e conservação da carga / Condutores e isolantes | 1571 | 2 | 2 |
| 2 | Eletrostática | 9.1 Carga e eletrização | 2 de 3 | Eletrização por atrito / Eletrização por contato | 937 | 2 | 1 |
| 3 | Eletrostática | 9.1 Carga e eletrização | 3 de 3 | Eletrização por indução / Eletroscópios | 1399 | 1 | 4 |
| 4 | Eletrostática | 9.2 Lei de Coulomb | 1 de 2 | Força elétrica entre cargas / Força, distância e cargas | 1335 | 4 | 2 |
| 5 | Eletrostática | 9.2 Lei de Coulomb | 2 de 2 | Superposição de forças / Equilíbrio com forças elétricas | 1512 | 4 | 4 |
| 6 | Eletrostática | 9.3 Campo e potencial elétrico | 1 de 6 | Campo elétrico / Campo de uma carga puntiforme | 918 | 2 | 2 |
| 7 | Eletrostática | 9.3 Campo e potencial elétrico | 2 de 6 | Superposição de campos / Linhas de campo | 884 | 2 | 2 |
| 8 | Eletrostática | 9.3 Campo e potencial elétrico | 3 de 6 | Campo uniforme / Trabalho da força elétrica | 918 | 3 | 3 |
| 9 | Eletrostática | 9.3 Campo e potencial elétrico | 4 de 6 | Potencial elétrico / Diferença de potencial e trabalho | 1347 | 4 | 1 |
| 10 | Eletrostática | 9.3 Campo e potencial elétrico | 5 de 6 | Equipotenciais e campo uniforme / Condutores em equilíbrio | 1027 | 3 | 2 |
| 11 | Eletrostática | 9.3 Campo e potencial elétrico | 6 de 6 | Poder das pontas e blindagem | 705 | 0 | 2 |
| 12 | Eletrostática | 9.4 Capacitores | 1 de 5 | Capacitância de um condutor / Condutores ligados | 949 | 1 | 1 |
| 13 | Eletrostática | 9.4 Capacitores | 2 de 5 | Capacitância / Carga e descarga do capacitor | 860 | 0 | 1 |
| 14 | Eletrostática | 9.4 Capacitores | 3 de 5 | Capacitor plano / Dielétricos | 969 | 2 | 1 |
| 15 | Eletrostática | 9.4 Capacitores | 4 de 5 | Polarização e rigidez dielétrica / Energia no capacitor | 1061 | 2 | 2 |
| 16 | Eletrostática | 9.4 Capacitores | 5 de 5 | Associação de capacitores em série / Capacitores em paralelo | 1100 | 2 | 3 |
| 17 | Eletricidade | 9.5 Corrente elétrica e resistores | 1 de 3 | Corrente elétrica / Circuito e efeitos da corrente | 1215 | 2 | 5 |
| 18 | Eletricidade | 9.5 Corrente elétrica e resistores | 2 de 3 | Primeira lei de Ohm | 780 | 2 | 2 |
| 19 | Eletricidade | 9.5 Corrente elétrica e resistores | 3 de 3 | Segunda lei de Ohm e resistividade | 745 | 2 | 3 |
| 20 | Eletricidade | 9.6 Potência e energia elétrica | 1 de 2 | Potência elétrica / Efeito Joule | 1202 | 4 | 1 |
| 21 | Eletricidade | 9.6 Potência e energia elétrica | 2 de 2 | Consumo e conta de energia | 752 | 2 | 1 |
| 22 | Eletricidade | 9.7 Associação de resistores | 1 de 3 | Associação em série | 834 | 1 | 2 |
| 23 | Eletricidade | 9.7 Associação de resistores | 2 de 3 | Associação em paralelo / Lâmpadas em série e em paralelo | 1283 | 3 | 2 |
| 24 | Eletricidade | 9.7 Associação de resistores | 3 de 3 | Associação mista / Curto-circuito | 1300 | 2 | 4 |
| 25 | Eletricidade | 9.8 Instrumentos de medida | 1 de 2 | Galvanômetro / Amperímetro / Voltímetro | 1183 | 3 | 3 |
| 26 | Eletricidade | 9.8 Instrumentos de medida | 2 de 2 | Medidores no circuito / Ponte de Wheatstone | 1099 | 3 | 3 |
| 27 | Eletricidade | 9.9 Geradores e receptores | 1 de 4 | Gerador e força eletromotriz / Potências e equação do gerador | 1371 | 3 | 2 |
| 28 | Eletricidade | 9.9 Geradores e receptores | 2 de 4 | Curto-circuito e curva do gerador / Circuito gerador-resistor | 1151 | 3 | 2 |
| 29 | Eletricidade | 9.9 Geradores e receptores | 3 de 4 | Associação de geradores / Receptores | 1272 | 4 | 3 |
| 30 | Eletricidade | 9.9 Geradores e receptores | 4 de 4 | Circuito gerador-receptor-resistor | 800 | 2 | 1 |
| 31 | Eletricidade | 9.10 Leis de Kirchhoff | 1 de 3 | Nós, ramos e malhas / Lei dos nós / Lei das malhas | 1245 | 0 | 3 |
| 32 | Eletricidade | 9.10 Leis de Kirchhoff | 2 de 3 | Resolvendo circuitos com Kirchhoff / Diferença de potencial num trecho | 1158 | 3 | 3 |
| 33 | Eletricidade | 9.10 Leis de Kirchhoff | 3 de 3 | Capacitor em circuito | 879 | 2 | 2 |
| 34 | Magnetismo e eletromagnetismo | 10.1 Campo magnético | 1 de 4 | Ímãs e polos / Campo magnético e linhas de campo | 1361 | 0 | 4 |
| 35 | Magnetismo e eletromagnetismo | 10.1 Campo magnético | 2 de 4 | Campo magnético terrestre / Experiência de Oersted | 1033 | 1 | 3 |
| 36 | Magnetismo e eletromagnetismo | 10.1 Campo magnético | 3 de 4 | Campo de fio retilíneo / Leis de Biot-Savart e de Ampère | 1271 | 3 | 5 |
| 37 | Magnetismo e eletromagnetismo | 10.1 Campo magnético | 4 de 4 | Campo de espira circular / Campo de solenoide | 1146 | 2 | 2 |
| 38 | Magnetismo e eletromagnetismo | 10.2 Força magnética | 1 de 4 | Força sobre carga em movimento | 909 | 2 | 2 |
| 39 | Magnetismo e eletromagnetismo | 10.2 Força magnética | 2 de 4 | Movimento de carga no campo | 995 | 2 | 3 |
| 40 | Magnetismo e eletromagnetismo | 10.2 Força magnética | 3 de 4 | Força sobre fio condutor / Força entre fios paralelos | 1140 | 2 | 2 |
| 41 | Magnetismo e eletromagnetismo | 10.2 Força magnética | 4 de 4 | Espira em campo magnético / Motor elétrico / Origem do magnetismo nos materiais | 1624 | 0 | 2 |
| 42 | Magnetismo e eletromagnetismo | 10.3 Indução eletromagnética | 1 de 3 | Corrente induzida / Fluxo magnético | 951 | 1 | 2 |
| 43 | Magnetismo e eletromagnetismo | 10.3 Indução eletromagnética | 2 de 3 | Lei de Faraday / Lei de Lenz | 1233 | 2 | 2 |
| 44 | Magnetismo e eletromagnetismo | 10.3 Indução eletromagnética | 3 de 3 | Força eletromotriz de movimento / Correntes de Foucault | 1142 | 1 | 1 |
| 45 | Magnetismo e eletromagnetismo | 10.4 Corrente alternada e transformadores | 1 de 2 | Geração de corrente alternada / Alternadores e dínamos / Valores eficazes | 1363 | 1 | 4 |
| 46 | Magnetismo e eletromagnetismo | 10.4 Corrente alternada e transformadores | 2 de 2 | Transformadores / Transmissão de energia elétrica | 1299 | 2 | 2 |
| 47 | Física moderna | 11.1 Relatividade restrita | 1 de 4 | A relatividade de Galileu e Newton / Postulados da relatividade | 1323 | 1 | 2 |
| 48 | Física moderna | 11.1 Relatividade restrita | 2 de 4 | Simultaneidade / Dilatação do tempo | 1640 | 4 | 3 |
| 49 | Física moderna | 11.1 Relatividade restrita | 3 de 4 | Contração do comprimento / Equivalência massa-energia | 1178 | 3 | 1 |
| 50 | Física moderna | 11.1 Relatividade restrita | 4 de 4 | Energia relativística | 791 | 2 | 1 |
| 51 | Física moderna | 11.2 Física quântica | 1 de 6 | Ondas eletromagnéticas / Espectro eletromagnético | 1261 | 3 | 2 |
| 52 | Física moderna | 11.2 Física quântica | 2 de 6 | Rádio, TV e micro-ondas / Do infravermelho aos raios gama | 1169 | 1 | 2 |
| 53 | Física moderna | 11.2 Física quântica | 3 de 6 | Quantização da energia | 918 | 3 | 1 |
| 54 | Física moderna | 11.2 Física quântica | 4 de 6 | Efeito fotoelétrico / Aplicações do efeito fotoelétrico | 1346 | 4 | 2 |
| 55 | Física moderna | 11.2 Física quântica | 5 de 6 | Modelo de Bohr / Níveis de energia e transições | 1361 | 4 | 2 |
| 56 | Física moderna | 11.2 Física quântica | 6 de 6 | Espectros atômicos / Dualidade onda-partícula | 1360 | 2 | 2 |

**Partes fora da régua (para o professor saber):**
- Longas (acima de 1 450 palavras): Carga e eletrização 1 (1 571, mas sem exemplo longo), Lei de Coulomb 2 (1 512, 4 exemplos), Força magnética 4 (1 624, três blocos sem exemplo, só qualitativos), Relatividade restrita 2 (1 640, 4 exemplos: o relógio de luz liga simultaneidade e dilatação, por isso juntos). Física quântica 4 (Efeito fotoelétrico) tem 1 346 palavras e 4 exemplos.
- Curta: Campo e potencial elétrico 6 (Poder das pontas e blindagem, 705 palavras, sem exemplo; na versão enxuta junta com a 5).

**Versão enxuta (54):** Campo e potencial 5 + 6 (1 732 palavras) e Corrente 2 + 3 (Primeira e Segunda lei de Ohm, 1 525). **Versão folgada (61):** dividir em duas as 5 partes longas acima.

**Por que não seguir o cronograma atual (26 partes):** daria 2 445 palavras por parte (mais de 40 minutos), e 59 blocos ficariam sem lugar. A régua da Física do PISM I (1 108) dá 57; a da Física do PISM II (912), 70.

## 4. Além do programa que está na apostila (manter, com nota "além do programa")
O dono decidiu em 23/11/2026 "só o que está no edital", lido como a banca lê; o que segue ficou na apostila e entra nos slides com nota:
- **Caiu em oficial do PISM III (fica sem ressalva, só a nota de que vai além da letra do descritor):** ponte de Wheatstone, galvanômetro com shunt e multiplicador, Leis de Kirchhoff, capacitor em circuito com gerador, correntes de Foucault, energia relativística.
- **Além da letra do edital, sem oficial conhecida (nota "além do programa"):** Capacitância de um condutor e Condutores ligados (9.4, potencial de equilíbrio de condutores esféricos); Associação de geradores (9.9); Origem do magnetismo nos materiais (10.2: dia, para e ferromagnetismo, sem histerese); A relatividade de Galileu e Newton (11.1, ponte para os postulados); Valores eficazes (10.4, só a ideia, sem conta, como o dono deixou).
- Biot-Savart e Ampère são **qualitativos** no edital ([73]); a apostila dá $B = \mu_0 i/(2\pi d)$, espira e solenoide com fórmula: manter as fórmulas como apoio, com nota (a prova usou as fórmulas em oficiais; conferir no estudo das questões).

## 5. O que reaproveitar
| De onde | O quê | Para |
|---|---|---|
| IF `circuitos-1/2.html` + `animacoes-eletricidade.js` (el-eletrons, el-carga, el-medidor) | elétrons livres andando no fio, carga acumulando, medidor com ponteiro | Corrente e resistores 1, Instrumentos 1 e 2 |
| IF `consumo-energia-1/2.html` | conta de luz, kWh, aparelhos | Potência e energia elétrica 2 |
| IF `ondas-eletromagneticas-1/2.html`, `radiacoes-saude.html` + `animacoes-ondas.js` (ondas-espectro) | espectro, telecomunicações, raios X e gama | Física quântica 1 e 2 |
| IF `usinas.html` | gerador da usina, transmissão | Corrente alternada 1 e 2 |
| PISM II `animacoes-ondas-a/b.js` | onda andando, λ e f | Ondas eletromagnéticas (Física quântica 1), dualidade |
| PISM I `animacoes-circular.js` (MCU com vetores) | partícula em MCU com a força central | Força magnética 2 (carga em campo uniforme) |
| PISM I `animacoes-fundamentos.js` / `animacoes-dinamica.js` (soma de vetores, decomposição) | setas que se somam | Lei de Coulomb 2, Campo e potencial 2 (superposição) |
| PISM I `animacoes-energia.js` (energia potencial e cinética, gráficos de barra) | troca de energia | Campo e potencial 3 e 4 (trabalho da força elétrica), Capacitores 4 |
| PISM II `animacoes-termodinamica-*.js` e `animacoes-gases.js` | pistão e partículas | Polarização do dielétrico (cargas que se orientam) |
| Química do PISM I `animacoes-modelos.js` (modelo de Bohr) | elétron saltando de nível e emitindo luz | Física quântica 5 e 6 |

Ainda não há nos slides: linhas de campo elétrico e magnético se desenhando, eletroscópio com folhas abrindo, capacitor carregando (gráfico U × t), regra da mão direita, espira girando no campo (motor e gerador), ímã entrando na bobina com o ponteiro do galvanômetro (Faraday e Lenz), transformador, relógio de luz, efeito fotoelétrico com elétrons saindo da placa. Sugestão: 8 a 10 arquivos de JS (um por subcapítulo grande), cerca de 70 animações, como na Física do PISM II.

Cuidados: circuitos ocupam a tela inteira (deixar a zona da câmera livre nos diagramas de Kirchhoff e Wheatstone); vetores ⊙ e ⊗ e B, v, F em 3D (desenho em perspectiva simples); notação Pot (não P) para potência, como na apostila.

## 6. Falhas encontradas (só listadas; nada corrigido)
- **AE do 3º ano, linha "Teoria:" com a numeração antiga** (de antes de 08/11/2026) em 6 unidades: associacao-de-resistores (9.5, hoje é Corrente e resistores), capacitores (9.8, hoje Instrumentos de medida), corrente-e-resistores (9.4, hoje Capacitores), geradores-e-receptores (9.6, hoje Potência), instrumentos-de-medida (9.9, hoje Geradores), potencia-e-energia-eletrica (9.7, hoje Associação). Conferir se o sistema usa essa linha para puxar a teoria; se usar, o livro do AE do 3º ano mostra a teoria errada nessas 6 unidades.
- **AE cita exemplos que não existem na apostila vigente** ("Depois dos exemplos … da teoria"): "Campo e força num ponto" (campo-e-potencial-eletrico), "Carga e distância" e "Dois capacitores em série" (capacitores), "Três esferas iguais" (carga-e-eletrizacao), "Lendo o gráfico do resistor" (corrente-e-resistores), "Ultravioleta e vermelho" e "Do nível 2 para o nível 1" (fisica-quantica), "Raio da trajetória" (forca-magnetica), "Lendo a curva do gerador" e "A lanterna" (geradores-e-receptores). São 10 nomes em 7 unidades.
- **AE sem as unidades** `leis-de-kirchhoff` e `corrente-alternada-e-transformadores` (continuam "a escrever" desde 08/11/2026; pendência já aberta no cérebro).
- **`apostilas/pism3/fisica/plano.md`:** a tabela "Capítulos e subcapítulos" e as seções seguintes descrevem a versão de 12/10/2026 (9.4 Corrente, 9.8 Capacitores…); o aviso está só na seção de decisões. A frase "Falta regravar os capítulos no sistema, com autorização do dono" (23/11) está velha: as pendências de 23/11/2026 dizem que a apostila só com o edital foi regravada e revisada.
- **`programas/fisica.md`, seção "Comparação com o que já foi escrito"** ainda diz "PISM III: o plano provável ('Energia e sociedade')".
- **Cronograma dos slides** (`pism3/fisica`): 5 tópicos com nome que não existe mais (Processos de eletrização, Associação de capacitores, Campo de espira e solenoide, Movimento de carga em campo magnético, Geração de energia elétrica e corrente alternada).
