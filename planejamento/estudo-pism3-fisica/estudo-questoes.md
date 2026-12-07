# Física do PISM III · estudo das questões oficiais (07/12/2026)

- **Data:** 07/12/2026. Estudo só de leitura: nenhuma parte criada, `cronograma.json` sem mudança, nada gravado no sistema.
- **Fontes lidas:**
  - `quarks-cerebro/apostilas/questoes/oficiais/pism3/<ano>/dia2-fisica.md` (2016 a 2026) e as provas de Física do PISM I e do PISM II (campo `Módulo:` e descritores PISM3-), para achar o Módulo III fora da prova do PISM III;
  - `apostilas/raio-x-provas.md` (seção PISM III · Física), `apostilas/pism3/fisica/portal/QUESTOES-PROBLEMA.md` (23/11/2026) e `apostilas/ae/pism3/fisica/ordem.md` (16 unidades, com Leis de Kirchhoff e Corrente alternada e transformadores "a escrever");
  - os lotes Modelo em `apostilas/questoes/modelos/pism3/fisica/` (base, n1/n2 e exercícios em sala `sala-cNN`);
  - `quarks-aulas/planejamento/questoes-pism2.md` e o campo `questoes` de `pism2/fisica` (as 26 do Módulo II da prova do PISM III, já usadas).
- **Sistema:** a cópia do Banco de questões lida hoje pela rota `importar.php?a=ler` (59 421 questões), só leitura: os 84 códigos, gabaritos, anos e fontes ("PISM III") batem com os arquivos do cérebro. A rota não devolve o subcapítulo; a classificação veio dos arquivos (iguais aos do banco).
- **Contas:** 49 contas de 40 questões refeitas em Python (`/tmp/claude-0/s/833791140277/scratchpad/fis3/contas.py`), todas batendo com o gabarito ou a resposta oficial (FIS-0369 com π = 3 e √2 = 1,4 da prova; FIS-0336 com um cabo de 200 m, como na figura e na resposta oficial).

## Resumo em 10 linhas
1. Do Módulo III há **84 oficiais**, todas da prova do PISM III (2016 a 2026): 41 objetivas e 43 discursivas (de 6 a 10 por ano; o resto da prova de Física é do Módulo II). Nível médio da prova: 3,0.
2. As provas do PISM I e do PISM II **não trazem** Módulo III de Física.
3. **Peso por capítulo do AE:** Física moderna 24, Magnetismo e eletromagnetismo 22, Eletricidade 21, Eletrostática 17.
4. Mais cobrados: Física quântica (14), Força magnética (11), Potência e energia elétrica (10), Relatividade (10, quase todo ano).
5. **Sem oficial:** Geradores e receptores e Corrente alternada e transformadores; o descritor F71 (corrente alternada) e o F77 (força entre fios paralelos) nunca caíram. Instrumentos de medida tem 1 (FIS-0372) e Leis de Kirchhoff 2 (FIS-0450, FIS-0427).
6. **Nenhuma anulada e nenhum duplo gabarito** no Módulo III.
7. **Com aviso** (enunciado ou resposta oficial com falha; o banco já avisa em todas, desde 23/11/2026): FIS-0424, 0362, 0487, 0339, 0494, 0501, 0386, 0366, 0389, 0478; e ressalvas de arredondamento ou de redação em FIS-0404, 0458, 0492, 0457, 0407, 0378, 0336, 0368, 0333, 0498.
8. **Proposta: 12 blocos "Questões do PISM"** com 71 oficiais (3 por capítulo: 6 + 6 + 5 na Eletrostática e 6 + 6 + 6 nos outros). **13 sobras** para as partes (3 de Potência, 1 de Campo magnético, 2 de Força magnética, 1 de Indução, 2 de Relatividade e 4 de Física quântica). Nenhuma fica fora.
9. **Modelo PISM III** (sem gêmeas e sem `ae-portal`): de 52 a 130 por subcapítulo; **aperto** em Leis de Kirchhoff (7), Corrente alternada e transformadores (3) e Ponte de Wheatstone (5).
10. **Falhas:** nenhum código, gabarito ou fonte divergente entre o banco e o cérebro. O lote `pism3-fisica-instrumentos-de-medida` e o subcapítulo Instrumentos de medida do AE não batem com a classificação do banco (Associação de resistores › Amperímetro/Voltímetro); o mesmo com Leis de Kirchhoff e Corrente alternada (Subcapítulos 2). Os lotes do Módulo II (Acústica, Ondas, MHS, Propagação do calor, Refração: 85 Modelo) estão na pasta `modelos/pism3/fisica`.

## 1. Todas as oficiais do Módulo III (84)

Na ordem do AE e, dentro do subcapítulo, do ano mais antigo ao mais novo.

| Código | Prova | Tipo | Gab. | Subcapítulo (AE) | Tema |
|---|---|---|---|---|---|
| FIS-0484 | PISM III 2017, q02 | objetiva | B | Carga e eletrização | três esferas: quem pode estar eletrizada |
| FIS-0449 | PISM III 2019, q01 | objetiva | B | Carga e eletrização | filete de água atraído pelo bastão |
| FIS-0373 | PISM III 2024, q03 | objetiva | B | Carga e eletrização | eletrização por atrito |
| FIS-0495 | PISM III 2016, q03 | objetiva | A | Lei de Coulomb | balança de torção: enunciado da lei |
| FIS-0485 | PISM III 2017, q03 | objetiva | A | Lei de Coulomb | contato e distância dobrada: F1 = 3F2 |
| FIS-0434 | PISM III 2020, q03 | objetiva | C | Lei de Coulomb | cabo de guerra eletrostático |
| FIS-0404 | PISM III 2022, discursiva 2 | discursiva | — | Lei de Coulomb | três cargas na semicircunferência (campo e força) |
| FIS-0490 | PISM III 2017, discursiva 3 | discursiva | — | Campo e potencial elétrico | campo no ponto médio e ponto de campo nulo |
| FIS-0477 | PISM III 2018, q05 | objetiva | C | Campo e potencial elétrico | bolinha que flutua no campo uniforme |
| FIS-0381 | PISM III 2023, q01 | objetiva | D | Campo e potencial elétrico | V2 − V1 = −E(x2 − x1) |
| FIS-0368 | PISM III 2025, discursiva 3 | discursiva | — | Campo e potencial elétrico | gota de Millikan (n = 2) |
| FIS-0335 | PISM III 2026, discursiva 1 | discursiva | — | Campo e potencial elétrico | elétrons entre placas: forças elétricas |
| FIS-0501 | PISM III 2016, discursiva 4 | discursiva | — | Capacitores | garrafa de Leyden |
| FIS-0475 | PISM III 2018, q03 | objetiva | E | Capacitores | capacitor e dielétrico |
| FIS-0433 | PISM III 2020, q02 | objetiva | C | Capacitores | capacitor em série para corrigir 100 → 20 µF (24 µF) |
| FIS-0387 | PISM III 2023, discursiva 2 | discursiva | — | Capacitores | desfibrilador (Q = 2,2 mC; R = 1000 Ω) |
| FIS-0380 | PISM III 2024, discursiva 5 | discursiva | — | Capacitores | blocos RC: corrente inicial e carga final (24 mC) |
| FIS-0437 | PISM III 2020, discursiva 1 | discursiva | — | Corrente e resistores | gráficos i × V de três resistores |
| FIS-0422 | PISM III 2021, q01 | objetiva | C | Corrente e resistores | resistividade para dobrar a potência (4ρ) |
| FIS-0370 | PISM III 2025, discursiva 5 | discursiva | — | Corrente e resistores | lanterna de LED (R mínimo ≈ 66,7 Ω) |
| FIS-0336 | PISM III 2026, discursiva 2 | discursiva | — | Corrente e resistores | cabo de cobre × alumínio (queda de tensão) |
| FIS-0496 | PISM III 2016, q04 | objetiva | C | Potência e energia elétrica | corrente do ar-condicionado (10 A) |
| FIS-0489 | PISM III 2017, discursiva 2 | discursiva | — | Potência e energia elétrica | três lâmpadas em dois circuitos |
| FIS-0481 | PISM III 2018, discursiva 4 | discursiva | — | Potência e energia elétrica | painel solar (3 m², 250 W, 2,08 A) |
| FIS-0451 | PISM III 2019, q03 | objetiva | C | Potência e energia elétrica | chuveiro de 220 V ligado em 127 V |
| FIS-0400 | PISM III 2022, q03 | objetiva | D | Potência e energia elétrica | resistor em série com lâmpada de 6 V (1,5 Ω) |
| FIS-0406 | PISM III 2022, discursiva 4 | discursiva | — | Potência e energia elétrica | aquecedor em 110 V e conta de luz |
| FIS-0383 | PISM III 2023, q03 | objetiva | C | Potência e energia elétrica | fusível (2 A e 220 W) |
| FIS-0386 | PISM III 2023, discursiva 1 | discursiva | — | Potência e energia elétrica | motor: corrente, resistência interna e energia |
| FIS-0366 | PISM III 2025, discursiva 1 | discursiva | — | Potência e energia elétrica | carro elétrico: recarga e autonomia |
| FIS-0337 | PISM III 2026, discursiva 3 | discursiva | — | Potência e energia elétrica | cordão de lâmpadas com chave A/B |
| FIS-0497 | PISM III 2016, q05 | objetiva | E | Associação de resistores | chave aberta e fechada (4 A e 20 A) |
| FIS-0500 | PISM III 2016, discursiva 3 | discursiva | — | Associação de resistores | associação mista (5 A; 2,5 V em R3) |
| FIS-0478 | PISM III 2018, discursiva 1 | discursiva | — | Associação de resistores | termorresistor na ponte de Wheatstone (90 °C) |
| FIS-0365 | PISM III 2025, q05 | objetiva | C | Associação de resistores | 1,5 kΩ com três resistores |
| FIS-0372 | PISM III 2024, q02 | objetiva | D | Instrumentos de medida | galvanômetro → voltímetro e amperímetro |
| FIS-0450 | PISM III 2019, q02 | objetiva | D | Leis de Kirchhoff | terceira pilha na árvore de Natal |
| FIS-0427 | PISM III 2021, discursiva 1 | discursiva | — | Leis de Kirchhoff | duas baterias e a chave S |
| FIS-0405 | PISM III 2022, discursiva 3 | discursiva | — | Campo magnético | espira em série com pilha (campo e deflexão) |
| FIS-0371 | PISM III 2024, q01 | objetiva | E | Campo magnético | origem do campo magnético da Terra |
| FIS-0369 | PISM III 2025, discursiva 4 | discursiva | — | Campo magnético | blindagem com duas espiras (10 A) |
| FIS-0331 | PISM III 2026, q02 | objetiva | A | Campo magnético | bússola sob o fio |
| FIS-0338 | PISM III 2026, discursiva 4 | discursiva | — | Campo magnético | falcão perto do fio de alta tensão (gráfico B × t) |
| FIS-0499 | PISM III 2016, discursiva 2 | discursiva | — | Força magnética | fragmentos no campo magnético (ω) |
| FIS-0491 | PISM III 2017, discursiva 4 | discursiva | — | Força magnética | balança magnética (m ≈ 0,14 g) |
| FIS-0482 | PISM III 2018, discursiva 5 | discursiva | — | Força magnética | espectrômetro de massas (B = 0,10 T) |
| FIS-0456 | PISM III 2019, discursiva 3 | discursiva | — | Força magnética | efeito Hall (B = 0,40 T) |
| FIS-0435 | PISM III 2020, q04 | objetiva | A | Força magnética | detector de elétrons: como acertar o detector |
| FIS-0428 | PISM III 2021, discursiva 2 | discursiva | — | Força magnética | filtro de velocidades (20 m/s) |
| FIS-0403 | PISM III 2022, discursiva 1 | discursiva | — | Força magnética | fio que sobe nas hastes (força e potência) |
| FIS-0385 | PISM III 2023, q05 | objetiva | C | Força magnética | elétron em órbita: sentido de B e de F |
| FIS-0389 | PISM III 2023, discursiva 4 | discursiva | — | Força magnética | implantação iônica (filtro e raio) |
| FIS-0330 | PISM III 2026, q01 | objetiva | B | Força magnética | próton na magnetosfera (espiral) |
| FIS-0332 | PISM III 2026, q03 | objetiva | C | Força magnética | motor elétrico e comutador |
| FIS-0486 | PISM III 2017, q04 | objetiva | B | Indução eletromagnética | anel caindo no campo (Lenz) |
| FIS-0458 | PISM III 2019, discursiva 5 | discursiva | — | Indução eletromagnética | amassador de latinhas (10⁴ A) |
| FIS-0439 | PISM III 2020, discursiva 3 | discursiva | — | Indução eletromagnética | espira em volta do solenoide (fem 1,5·10⁻⁴ V) |
| FIS-0424 | PISM III 2021, q03 | objetiva | B | Indução eletromagnética | ímã afastado do circuito aberto |
| FIS-0379 | PISM III 2024, discursiva 4 | discursiva | — | Indução eletromagnética | disco girando no campo (corrente em P) |
| FIS-0362 | PISM III 2025, q02 | objetiva | D | Indução eletromagnética | fogão de indução |
| FIS-0494 | PISM III 2016, q02 | objetiva | C | Relatividade | massa para a energia do reator |
| FIS-0487 | PISM III 2017, q05 | objetiva | E | Relatividade | postulados e afirmações sobre massa |
| FIS-0480 | PISM III 2018, discursiva 3 | discursiva | — | Relatividade | césio-137 de Goiânia (E = mc²) |
| FIS-0438 | PISM III 2020, discursiva 2 | discursiva | — | Relatividade | nave: tempo e comprimento (1440 m) |
| FIS-0398 | PISM III 2022, q01 | objetiva | D | Relatividade | vagão e simultaneidade |
| FIS-0388 | PISM III 2023, discursiva 3 | discursiva | — | Relatividade | nave entre o Sol e a Terra (v = 3c/5) |
| FIS-0374 | PISM III 2024, q04 | objetiva | E | Relatividade | comprimento próprio da segunda nave (16 m) |
| FIS-0363 | PISM III 2025, q03 | objetiva | B | Relatividade | gêmeos Alice e Bob |
| FIS-0334 | PISM III 2026, q05 | objetiva | C | Relatividade | limites da mecânica de Newton |
| FIS-0339 | PISM III 2026, discursiva 5 | discursiva | — | Relatividade | massa que o Sol perde |
| FIS-0498 | PISM III 2016, discursiva 1 | discursiva | — | Física quântica | Bohr: energias no nível 3 |
| FIS-0492 | PISM III 2017, discursiva 5 | discursiva | — | Física quântica | efeito fotoelétrico: fóton de 396 nm e função trabalho |
| FIS-0474 | PISM III 2018, q02 | objetiva | B | Física quântica | espectroscopia de fotoelétrons no grafeno |
| FIS-0452 | PISM III 2019, q04 | objetiva | B | Física quântica | cor e temperatura das estrelas |
| FIS-0453 | PISM III 2019, q05 | objetiva | A | Física quântica | eletroscópio iluminado |
| FIS-0457 | PISM III 2019, discursiva 4 | discursiva | — | Física quântica | lâmpada fluorescente: níveis do mercúrio |
| FIS-0440 | PISM III 2020, discursiva 4 | discursiva | — | Física quântica | gráfico Ec × f: metal e constante de Planck |
| FIS-0426 | PISM III 2021, q05 | objetiva | A | Física quântica | afirmações sobre o modelo de Bohr |
| FIS-0431 | PISM III 2021, discursiva 5 | discursiva | — | Física quântica | de Broglie de uma pessoa (10⁻³⁶ m) |
| FIS-0407 | PISM III 2022, discursiva 5 | discursiva | — | Física quântica | Bohr: energia de ionização com os dados da prova |
| FIS-0384 | PISM III 2023, q04 | objetiva | D | Física quântica | teorias da Física moderna |
| FIS-0375 | PISM III 2024, q05 | objetiva | D | Física quântica | dualidade onda-partícula: afirmações |
| FIS-0378 | PISM III 2024, discursiva 3 | discursiva | — | Física quântica | frequências de ionização e de emissão (f0/9 e 8f0/9) |
| FIS-0333 | PISM III 2026, q04 | objetiva | C | Física quântica | tubo de Lenard: intensidade e corrente |

## 2. Raio-x da banca

### 2.1 Por capítulo e subcapítulo do AE (84)
| Capítulo | Subcapítulo | Oficiais |
|---|---|--:|
| Eletrostática (17) | Carga e eletrização | 3 |
| | Lei de Coulomb | 4 |
| | Campo e potencial elétrico | 5 |
| | Capacitores | 5 |
| Eletricidade (21) | Corrente e resistores | 4 |
| | Potência e energia elétrica | 10 |
| | Associação de resistores | 4 |
| | Instrumentos de medida | 1 |
| | Geradores e receptores | 0 |
| | Leis de Kirchhoff | 2 |
| Magnetismo e eletromagnetismo (22) | Campo magnético | 5 |
| | Força magnética | 11 |
| | Indução eletromagnética | 6 |
| | Corrente alternada e transformadores | 0 |
| Física moderna (24) | Relatividade | 10 |
| | Física quântica | 14 |

### 2.2 Temas que se repetem
- **Movimento de carga em campo magnético** (7 de 11 da Força magnética): espectrômetro, filtro de velocidades, efeito Hall, magnetosfera. A banca gosta de produto vetorial com eixos x, y, z dados na figura.
- **Dilatação do tempo e contração do comprimento** (7 de 10 da Relatividade), com fator 0,6 ou 0,8 (v = 0,8c ou 0,6c).
- **Efeito fotoelétrico e modelo de Bohr** (12 de 14 da Física quântica): função trabalho, gráfico Ec × f, níveis do hidrogênio e do mercúrio.
- **Potência e consumo** em contexto do dia a dia (chuveiro, ar-condicionado, painel solar, carro elétrico, conta de luz).
- **Campo uniforme entre placas** (Millikan, câmara "antigravidade", detectores).

### 2.3 Estilo e armadilhas
- Metade da prova é discursiva, com 2 ou 3 itens encadeados e dados no cabeçalho ($k$, $e$, resistividades): os slides precisam do molde de discursiva com critério por item.
- Regra da mão direita com sinal da carga (elétron): FIS-0385, 0330, 0405, 0428.
- Afirmações I, II, III com uma frase "quase certa" (FIS-0424, 0474, 0375, 0487).
- Dados arredondados que não fecham com o valor real (FIS-0407, 0498, 0389, 0339): a resolução segue o dado da prova e avisa.

### 2.4 O que isso pede dos slides
- Telas de produto vetorial e regra da mão direita com os eixos da prova; trajetórias circulares e em espiral animadas.
- Contas de relatividade com o fator de Lorentz em números redondos (0,6 e 0,8).
- Gráficos (i × V, Ec × f, B × t, níveis de energia) desenhados em SVG.

## 3. Blocos "Questões do PISM" (proposta)

Cada bloco segue a ordem dos subcapítulos do AE e, dentro deles, a ordem da prova. Lista final em `planejamento/questoes-pism3-fisica.md`.

### Eletrostática · Questões do PISM · Parte 1 de 3
- FIS-0484 (PISM III 2017, q02) · Carga e eletrização: três esferas: quem pode estar eletrizada
- FIS-0449 (PISM III 2019, q01) · Carga e eletrização: filete de água atraído pelo bastão
- FIS-0373 (PISM III 2024, q03) · Carga e eletrização: eletrização por atrito
- FIS-0495 (PISM III 2016, q03) · Lei de Coulomb: balança de torção: enunciado da lei
- FIS-0485 (PISM III 2017, q03) · Lei de Coulomb: contato e distância dobrada: F1 = 3F2
- FIS-0434 (PISM III 2020, q03) · Lei de Coulomb: cabo de guerra eletrostático

### Eletrostática · Questões do PISM · Parte 2 de 3
- FIS-0404 (PISM III 2022, discursiva 2) · Lei de Coulomb: três cargas na semicircunferência (campo e força) — **nota:** o item A é de campo e o B de Coulomb; resposta oficial com uma linha intermediária errada (denominador 2R²), resultado certo
- FIS-0490 (PISM III 2017, discursiva 3) · Campo e potencial elétrico: campo no ponto médio e ponto de campo nulo
- FIS-0477 (PISM III 2018, q05) · Campo e potencial elétrico: bolinha que flutua no campo uniforme
- FIS-0381 (PISM III 2023, q01) · Campo e potencial elétrico: V2 − V1 = −E(x2 − x1)
- FIS-0368 (PISM III 2025, discursiva 3) · Campo e potencial elétrico: gota de Millikan (n = 2) — **nota:** a resposta oficial escreve |ε| para a carga do elétron
- FIS-0335 (PISM III 2026, discursiva 1) · Campo e potencial elétrico: elétrons entre placas: forças elétricas

### Eletrostática · Questões do PISM · Parte 3 de 3
- FIS-0501 (PISM III 2016, discursiva 4) · Capacitores: garrafa de Leyden — **nota:** "permeabilidade" no lugar de permissividade e "Layden" no lugar de Leyden (aviso no banco)
- FIS-0475 (PISM III 2018, q03) · Capacitores: capacitor e dielétrico
- FIS-0433 (PISM III 2020, q02) · Capacitores: capacitor em série para corrigir 100 → 20 µF (24 µF)
- FIS-0387 (PISM III 2023, discursiva 2) · Capacitores: desfibrilador (Q = 2,2 mC; R = 1000 Ω) — **nota:** modelo simplificado de corrente constante, proposto pela própria questão
- FIS-0380 (PISM III 2024, discursiva 5) · Capacitores: blocos RC: corrente inicial e carga final (24 mC) — **nota:** junta capacitores e circuitos (corrente inicial com capacitor descarregado)

### Eletricidade · Questões do PISM · Parte 1 de 3
- FIS-0437 (PISM III 2020, discursiva 1) · Corrente e resistores: gráficos i × V de três resistores — **nota:** junta Ohm e associação; fica em Corrente e resistores
- FIS-0422 (PISM III 2021, q01) · Corrente e resistores: resistividade para dobrar a potência (4ρ)
- FIS-0370 (PISM III 2025, discursiva 5) · Corrente e resistores: lanterna de LED (R mínimo ≈ 66,7 Ω)
- FIS-0336 (PISM III 2026, discursiva 2) · Corrente e resistores: cabo de cobre × alumínio (queda de tensão) — **nota:** a resposta oficial escreve "200 × 10⁻⁶ m" (a unidade é m²)
- FIS-0489 (PISM III 2017, discursiva 2) · Potência e energia elétrica: três lâmpadas em dois circuitos — **nota:** no banco desde 23/11/2026 em Potência e energia elétrica (brilho)
- FIS-0481 (PISM III 2018, discursiva 4) · Potência e energia elétrica: painel solar (3 m², 250 W, 2,08 A)

### Eletricidade · Questões do PISM · Parte 2 de 3
- FIS-0400 (PISM III 2022, q03) · Potência e energia elétrica: resistor em série com lâmpada de 6 V (1,5 Ω)
- FIS-0406 (PISM III 2022, discursiva 4) · Potência e energia elétrica: aquecedor em 110 V e conta de luz
- FIS-0386 (PISM III 2023, discursiva 1) · Potência e energia elétrica: motor: corrente, resistência interna e energia — **nota:** "energia cinética" no item C; o certo é energia mecânica (aviso no banco)
- FIS-0366 (PISM III 2025, discursiva 1) · Potência e energia elétrica: carro elétrico: recarga e autonomia — **nota:** resposta oficial com "40 kWh" no item B; a bateria é de 45 kWh (aviso no banco)
- FIS-0337 (PISM III 2026, discursiva 3) · Potência e energia elétrica: cordão de lâmpadas com chave A/B
- FIS-0497 (PISM III 2016, q05) · Associação de resistores: chave aberta e fechada (4 A e 20 A)

### Eletricidade · Questões do PISM · Parte 3 de 3
- FIS-0500 (PISM III 2016, discursiva 3) · Associação de resistores: associação mista (5 A; 2,5 V em R3)
- FIS-0478 (PISM III 2018, discursiva 1) · Associação de resistores: termorresistor na ponte de Wheatstone (90 °C) — **nota:** na resposta oficial I₁ e I₂ estão trocados (aviso no banco); a ponte de Wheatstone é "associação" no edital
- FIS-0365 (PISM III 2025, q05) · Associação de resistores: 1,5 kΩ com três resistores
- FIS-0372 (PISM III 2024, q02) · Instrumentos de medida: galvanômetro → voltímetro e amperímetro — **nota:** no banco está em Associação de resistores › Voltímetro (decisão de 23/11/2026); no AE é Instrumentos de medida
- FIS-0450 (PISM III 2019, q02) · Leis de Kirchhoff: terceira pilha na árvore de Natal — **nota:** no banco: Geradores e receptores › Leis de Kirchhoff
- FIS-0427 (PISM III 2021, discursiva 1) · Leis de Kirchhoff: duas baterias e a chave S — **nota:** no banco: Geradores e receptores › Leis de Kirchhoff

### Magnetismo e eletromagnetismo · Questões do PISM · Parte 1 de 3
- FIS-0405 (PISM III 2022, discursiva 3) · Campo magnético: espira em série com pilha (campo e deflexão) — **nota:** item C usa força magnética (junta Campo e Força); a prova não dá μ₀, resposta (B) em letras
- FIS-0369 (PISM III 2025, discursiva 4) · Campo magnético: blindagem com duas espiras (10 A)
- FIS-0331 (PISM III 2026, q02) · Campo magnético: bússola sob o fio
- FIS-0338 (PISM III 2026, discursiva 4) · Campo magnético: falcão perto do fio de alta tensão (gráfico B × t)
- FIS-0499 (PISM III 2016, discursiva 2) · Força magnética: fragmentos no campo magnético (ω)
- FIS-0491 (PISM III 2017, discursiva 4) · Força magnética: balança magnética (m ≈ 0,14 g)

### Magnetismo e eletromagnetismo · Questões do PISM · Parte 2 de 3
- FIS-0482 (PISM III 2018, discursiva 5) · Força magnética: espectrômetro de massas (B = 0,10 T)
- FIS-0456 (PISM III 2019, discursiva 3) · Força magnética: efeito Hall (B = 0,40 T)
- FIS-0428 (PISM III 2021, discursiva 2) · Força magnética: filtro de velocidades (20 m/s)
- FIS-0403 (PISM III 2022, discursiva 1) · Força magnética: fio que sobe nas hastes (força e potência) — **nota:** a resposta oficial não considera a energia dissipada por efeito Joule (potência só mecânica)
- FIS-0389 (PISM III 2023, discursiva 4) · Força magnética: implantação iônica (filtro e raio) — **nota:** massa do Li⁺ cerca de cem vezes menor que a real (aviso no banco)
- FIS-0330 (PISM III 2026, q01) · Força magnética: próton na magnetosfera (espiral)

### Magnetismo e eletromagnetismo · Questões do PISM · Parte 3 de 3
- FIS-0332 (PISM III 2026, q03) · Força magnética: motor elétrico e comutador — **nota:** descritor F79 (motores elétricos)
- FIS-0458 (PISM III 2019, discursiva 5) · Indução eletromagnética: amassador de latinhas (10⁴ A) — **nota:** na substituição oficial falta o π = 3 (resultado oficial 10⁴ A está certo)
- FIS-0439 (PISM III 2020, discursiva 3) · Indução eletromagnética: espira em volta do solenoide (fem 1,5·10⁻⁴ V)
- FIS-0424 (PISM III 2021, q03) · Indução eletromagnética: ímã afastado do circuito aberto — **nota:** gabarito B, mas a afirmação II inverte causa e efeito e o circuito está aberto (aviso no banco)
- FIS-0379 (PISM III 2024, discursiva 4) · Indução eletromagnética: disco girando no campo (corrente em P)
- FIS-0362 (PISM III 2025, q02) · Indução eletromagnética: fogão de indução — **nota:** a justificativa completa usa autoindução (fora do edital); a B é discutível (aviso no banco)

### Física moderna · Questões do PISM · Parte 1 de 3
- FIS-0480 (PISM III 2018, discursiva 3) · Relatividade: césio-137 de Goiânia (E = mc²)
- FIS-0438 (PISM III 2020, discursiva 2) · Relatividade: nave: tempo e comprimento (1440 m)
- FIS-0398 (PISM III 2022, q01) · Relatividade: vagão e simultaneidade
- FIS-0388 (PISM III 2023, discursiva 3) · Relatividade: nave entre o Sol e a Terra (v = 3c/5)
- FIS-0374 (PISM III 2024, q04) · Relatividade: comprimento próprio da segunda nave (16 m)
- FIS-0363 (PISM III 2025, q03) · Relatividade: gêmeos Alice e Bob

### Física moderna · Questões do PISM · Parte 2 de 3
- FIS-0334 (PISM III 2026, q05) · Relatividade: limites da mecânica de Newton
- FIS-0339 (PISM III 2026, discursiva 5) · Relatividade: massa que o Sol perde — **nota:** Sol irradiando cerca de 26 vezes a potência real; a conta segue o dado da banca (aviso no banco)
- FIS-0498 (PISM III 2016, discursiva 1) · Física quântica: Bohr: energias no nível 3 — **nota:** com os dados arredondados, −1,5 eV (o experimental é −1,51 eV)
- FIS-0492 (PISM III 2017, discursiva 5) · Física quântica: efeito fotoelétrico: fóton de 396 nm e função trabalho — **nota:** a resposta oficial usa a velocidade da luz na energia cinética e arredonda 1,32 para 1,35 (aviso no banco)
- FIS-0474 (PISM III 2018, q02) · Física quântica: espectroscopia de fotoelétrons no grafeno
- FIS-0457 (PISM III 2019, discursiva 4) · Física quântica: lâmpada fluorescente: níveis do mercúrio — **nota:** a resposta oficial arredonda λ₃₀ antes: 1184 nm × 1212 nm, ambos 1,2·10³ nm

### Física moderna · Questões do PISM · Parte 3 de 3
- FIS-0440 (PISM III 2020, discursiva 4) · Física quântica: gráfico Ec × f: metal e constante de Planck
- FIS-0431 (PISM III 2021, discursiva 5) · Física quântica: de Broglie de uma pessoa (10⁻³⁶ m)
- FIS-0407 (PISM III 2022, discursiva 5) · Física quântica: Bohr: energia de ionização com os dados da prova — **nota:** 2,8·10⁻¹⁸ J com os dados da prova (o real é 2,2·10⁻¹⁸ J)
- FIS-0384 (PISM III 2023, q04) · Física quântica: teorias da Física moderna
- FIS-0378 (PISM III 2024, discursiva 3) · Física quântica: frequências de ionização e de emissão (f0/9 e 8f0/9) — **nota:** o enunciado chama de "energia de ionização" a energia do nível
- FIS-0333 (PISM III 2026, q04) · Física quântica: tubo de Lenard: intensidade e corrente — **nota:** o texto diz Nobel "em 1905" (foi em 1921)

## Sobras para as partes (13)

- **Potência e energia elétrica:** FIS-0496 (PISM III 2016, q04, corrente do ar-condicionado (10 A)); FIS-0451 (PISM III 2019, q03, chuveiro de 220 V ligado em 127 V); FIS-0383 (PISM III 2023, q03, fusível (2 A e 220 W))
- **Campo magnético:** FIS-0371 (PISM III 2024, q01, origem do campo magnético da Terra)
- **Força magnética:** FIS-0435 (PISM III 2020, q04, detector de elétrons: como acertar o detector); FIS-0385 (PISM III 2023, q05, elétron em órbita: sentido de B e de F)
- **Indução eletromagnética:** FIS-0486 (PISM III 2017, q04, anel caindo no campo (Lenz))
- **Relatividade:** FIS-0494 (PISM III 2016, q02, massa para a energia do reator; nota: fórmula do enunciado com √(1 + v²/c²); não muda a resposta (aviso no banco)); FIS-0487 (PISM III 2017, q05, postulados e afirmações sobre massa; nota: o item i só é falso na linguagem da "massa relativística" (aviso no banco))
- **Física quântica:** FIS-0452 (PISM III 2019, q04, cor e temperatura das estrelas; nota: junta com cores (PISM2-F46); radiação térmica qualitativa); FIS-0453 (PISM III 2019, q05, eletroscópio iluminado); FIS-0426 (PISM III 2021, q05, afirmações sobre o modelo de Bohr); FIS-0375 (PISM III 2024, q05, dualidade onda-partícula: afirmações)

### 3.1 Modelo por subcapítulo (sem gêmeas; nunca `ae-portal`)

Contagem dos arquivos do cérebro (`modelos/pism3/fisica`), pelo Subcapítulo e, quando ele aponta para uma unidade do AE, pelo Subcapítulo 2.

| Subcapítulo (AE) | Modelo base | n1/n2 | Exercícios em sala | Total | Observação |
|---|--:|--:|--:|--:|---|
| Carga e eletrização | 10 | 80 | 4 | 94 | |
| Lei de Coulomb | 10 | 40 | 9 | 59 | sem n2 |
| Campo e potencial elétrico | 10 | 100 | 20 | 130 | |
| Capacitores | 10 | 80 | 16 | 106 | |
| Corrente e resistores | 15 | 60 | 9 | 84 | sem n2 |
| Potência e energia elétrica | 10 | 61 | 9 | 80 | sem n2 |
| Associação de resistores | 10 | 79 | 14 | 103 | mais 5 de Ponte de Wheatstone (só em sala) |
| Instrumentos de medida (no banco, Associação › Amperímetro e Voltímetro) | 10 | 40 | 2 | 52 | o lote `instrumentos-de-medida` existe, mas as questões foram reclassificadas em 23/11/2026 |
| Geradores e receptores | 8 | 60 | 30 | 98 | 2 com etiqueta "fora do edital" (potência máxima) |
| Leis de Kirchhoff (no banco, Geradores › Leis de Kirchhoff) | 2 | 0 | 5 | 7 | **aperto** |
| Campo magnético | 10 | 80 | 7 | 97 | |
| Força magnética | 10 | 80 | 10 | 100 | |
| Indução eletromagnética | 10 | 100 | 9 | 119 | 1 fora do edital (indutância); valor eficaz com conta a conferir |
| Corrente alternada e transformadores (no banco, Indução › Corrente alternada) | 0 | 0 | 3 | 3 | **aperto**; 1 fora do edital (valor eficaz com conta) |
| Relatividade | 10 | 80 | 3 | 93 | |
| Física quântica | 25 | 100 | 5 | 130 | 1 fora do edital (incerteza) |

## 4. Contas conferidas (Python, 07/12/2026)
49 contas de 40 questões, todas batendo: FIS-0485, 0477, 0433, 0387, 0380, 0368, 0335, 0496, 0489, 0481, 0451, 0400, 0406, 0383, 0386, 0366, 0370, 0336, 0337, 0497, 0500, 0478, 0365, 0369, 0491, 0456, 0428, 0439, 0438, 0374, 0378, 0431, 0440, 0480, 0339, 0498 (e as qualitativas lidas uma a uma). As demais têm a conta já conferida na Teoria do Portal (23/11/2026).

## 5. Falhas encontradas (só listadas)
- **Classificação dupla:** as unidades do AE Instrumentos de medida, Leis de Kirchhoff e Corrente alternada e transformadores existem no AE (as duas últimas "a escrever"), mas no banco essas questões estão como Subcapítulo 2 de outras unidades (decisão de 23/11/2026). Os slides seguem o AE e citam a classificação do banco nas notas.
- **Pasta dos Modelo:** 85 Modelo do Módulo II (Acústica, Ondas, MHS, Propagação do calor, Refração) estão em `modelos/pism3/fisica`; não entram nestes slides.
- **Modelo fora do edital** já etiquetadas (incerteza, indutância, potência máxima, valor eficaz com conta): não usar.
- Nenhum código, gabarito, ano ou fonte diverge entre o banco e o cérebro.

## 6. Decisões do dono (recomendação entre parênteses)
1. Blocos (**12 blocos, 71 oficiais, 13 sobras**; alternativa: 14 blocos com todas as 84, sem sobras).
2. Subcapítulos do AE para as três questões classificadas de outro jeito no banco (**seguir o AE**: FIS-0372 em Instrumentos de medida; FIS-0450 e FIS-0427 em Leis de Kirchhoff).
3. Corrente alternada e transformadores e Geradores e receptores sem oficial (**só Modelo e exercícios em sala**, com nota; corrente alternada qualitativa, como no edital).
4. Questões com aviso (**entram todas**, com a resolução explicando, como o banco já faz).
