# Química do PISM II · estudo das questões oficiais (07/12/2026)

- **Data:** 07/12/2026. Estudo só de leitura: nenhuma parte criada, nada gravado no sistema. O `cronograma.json` não foi mexido; a lista dos blocos no formato do campo `questoes` está pronta em `questoes-cronograma.json` (nesta pasta).
- **Fontes lidas:**
  - `quarks-cerebro/apostilas/questoes/oficiais/pism2/<ano>/dia1-quimica.md` (2016 a 2026) e as provas do PISM I e do PISM III, para achar o Módulo II que caiu nelas (campo `Módulo:`);
  - `apostilas/programas/quimica-pism.txt`, págs. 66 a 68 (Módulo II, descritores PISM2-Q.01 a .19);
  - `apostilas/raio-x-provas.md` (PISM II · Química);
  - `apostilas/pism2/quimica/plano.md` e os títulos dos blocos `Teoria:` de `cap02`, `cap03`, `cap05`, `cap06`, `cap07`, `cap11` e `cap13` (o que a apostila ensina);
  - os lotes Modelo em `apostilas/questoes/modelos/pism2/quimica/` (nunca `modelos/ae-portal`; não há gêmeas de Química do PISM II);
  - `quarks-aulas/planejamento/cronograma.json` (`pism2/quimica`: 4 capítulos, 26 partes, nenhum bloco).
- **Sistema:** cópia do Banco de questões lida hoje pela rota `importar.php?a=ler` (59 421 questões; 11 281 de Química). Nenhuma escrita. Os 74 códigos, gabaritos e fontes batem com os arquivos do cérebro.
- **Contas:** 34 respostas conferidas em Python (20 objetivas e 14 discursivas), em `/tmp/claude-0/s/833791140277/scratchpad/qui2/contas.py`. Todas batem com o gabarito (com as ressalvas da seção 4).

## Resumo em 10 linhas
1. Do Módulo II há **74 oficiais**: 69 na prova do PISM II (2016 a 2026), 2 na prova do PISM I (QUI-0068, 2019; QUI-0033, 2022) e 3 na do PISM III (QUI-0200, 2020; QUI-0152, 2023; QUI-0095, 2026), que no banco têm a fonte "PISM II (prova do PISM I/III)". A prova do PISM II traz ainda **8 do Módulo I** (óxidos, sais, reações inorgânicas, estados físicos), que ficam no PISM I.
2. São 50 objetivas e 24 discursivas; 5 a 8 por ano.
3. **Peso por capítulo do cronograma:** Estequiometria e soluções 28; Química orgânica e ambiente 27; Termoquímica 13 (com a anulada); Propriedades e ligações 6. Mais cobrados: Concentração (9, quase todo ano), Funções orgânicas (9), Introdução à orgânica (8), Entalpia (6), Gases (5) e Solubilidade (5).
4. **Sem nenhuma oficial:** Polaridade e Oxirredução e Nox (e Leis ponderais, se entrar). Com uma só: Propriedades periódicas e Geometria molecular (as duas pela prova do PISM I), Combustíveis e Hidrocarbonetos (pela prova do PISM III).
5. **Hibridização do carbono:** a apostila não ensina (o `plano.md` diz "fora do programa", e o programa de fato não cita), mas a banca cobra quase todo ano: 3 objetivas inteiras (QUI-0171, QUI-0118, QUI-0081) e itens de outras 9 (QUI-0231, 0223, 0227, 0210, 0156, 0206, 0179, 0111, 0233). Também não há Modelo de hibridização. **É a maior decisão deste estudo** (seção 6).
6. **Com problema:** QUI-0157 (2021) anulada; QUI-0122 (2022) com duas respostas aceitas (48,9 L ou 44,8 L: "CNTP" com 298 K); QUI-0159 (2021) com ΔH "por mol" numa equação de 2 mol (aceitar 1,75·10⁹ e 8,75·10⁸ kcal, aviso já no banco); QUI-0209 (2018) com ΔHf(KClO₃) = +315 na prova (o real é negativo) e dois itens "c".
7. **Fora da apostila (com nota):** raio atômico (QUI-0068), titulação (QUI-0048 B), mistura de soluções com reação (QUI-0183), isomeria (QUI-0176, Módulo III) e a hibridização do item 5.
8. **Questões que juntam dois capítulos:** QUI-0227 (concentração + hibridização) vai para a orgânica; QUI-0122 (volume de gás + Lei de Hess) fica na Termoquímica, que vem depois de Gases; QUI-0083 (porcentagem + ligação de hidrogênio) fica em Concentração; QUI-0234 (neutralização do Módulo I + volume de CO₂) fica em Cálculo estequiométrico.
9. Proposta: **11 blocos "Questões do PISM"** com 64 oficiais (Propriedades e ligações 1, Estequiometria e soluções 4, Termoquímica 2, Química orgânica e ambiente 4). Sobram 9 para as partes e 1 fica fora (a anulada).
10. **Modelo do PISM II** (sem gêmeas): de 39 a 165 por subcapítulo; nenhum aperto sério. Os menores: Energia de ligação 39, Propriedades periódicas 42 (sem lote base), Leis ponderais 51, Lei de Hess 56, Diluição 59. Nenhuma falha de banco encontrada (fontes certas: "Modelo PISM II" e "Modelo Livros").

## 1. Todas as oficiais do Módulo II (69 + 2 + 3)

Classificação no subcapítulo **do cronograma** (o do banco às vezes difere: "Ligação iônica/covalente" → Regra do octeto e fórmula de Lewis; "Hibridização" → Introdução à química orgânica; "Isomeria" → Funções orgânicas; "Sais" → Cálculo estequiométrico). Gases já no subcapítulo `gases` (Estudo dos gases, apostila 5.5), depois de Cálculo estequiométrico. Em 2016 as objetivas são q11 a q15; em 2017 e 2018, q06 a q10; de 2019 em diante, q16 a q20; `q-a1` e `q-a2` são as discursivas. Destino: bloco N (numeração corrida da seção 3), sobra ou fora.

| Ano | Prova | Nº | Código | Tipo | Subcapítulo (cronograma) | Gab. | Nív. | Destino | Observação |
|---|---|---|---|---|---|---|---|---|---|
| 2016 | PISM II | q-a1 | QUI-0233 | d | Funções orgânicas | — | 3 | bloco 9 | PABA e Bz-3: funções e sp² |
| 2016 | PISM II | q-a2 | QUI-0234 | d | Cálculo estequiométrico | — | 3 | bloco 2 | azia: a–c são do Módulo I (neutralização); d) volume de CO₂ — **oficial usa 22,7 L/mol (113,5 mL); com 22,4 dá 112 mL** |
| 2016 | PISM II | q11 | QUI-0228 | o | Entalpia | C | 3 | bloco 6 | entalpia de neutralização ácido forte + base forte |
| 2016 | PISM II | q13 | QUI-0230 | o | Concentração das soluções | E | 3 | bloco 3 | ibuprofeno na urina (mol/L) |
| 2016 | PISM II | q14 | QUI-0231 | o | Introdução à química orgânica | A | 3 | bloco 8 | BHT: quaternários, terciários, fórmula, sp² |
| 2016 | PISM II | q15 | QUI-0232 | o | Funções orgânicas | B | 2 | bloco 9 | saquinavir: funções destacadas |
| 2017 | PISM II | q-a1 | QUI-0226 | d | Energia de ligação | — | 3 | bloco 7 | H₂ + O₂ por energias de ligação; b) oficial aceita 224 L ou 227 L |
| 2017 | PISM II | q-a2 | QUI-0227 | d | Introdução à química orgânica | — | 3 | bloco 8 | **junta dois capítulos:** a) Ca²⁺ em mol/L; b) **hibridização** da vitamina A; c) formol e ureia |
| 2017 | PISM II | q07 | QUI-0222 | o | Combustíveis | D | 3 | bloco 7 | energia de uma barra de cereal |
| 2017 | PISM II | q08 | QUI-0223 | o | Introdução à química orgânica | D | 3 | bloco 8 | nandrolona: **terciários sp³** |
| 2017 | PISM II | q10 | QUI-0225 | o | Funções orgânicas | E | 2 | bloco 10 | gingerol: funções |
| 2018 | PISM II | q-a1 | QUI-0209 | d | Entalpia | — | 3 | bloco 6 | ΔH por entalpias de formação; **prova traz ΔHf(KClO₃) = +315 (real ≈ −398) e dois itens "c"**; usar o dado |
| 2018 | PISM II | q-a2 | QUI-0210 | d | Introdução à química orgânica | — | 3 | bloco 8 | flavonol: funções e **hibridização** |
| 2018 | PISM II | q06 | QUI-0204 | o | Cálculo estequiométrico | C | 3 | bloco 2 | H₂O₂ → O₂ nas CNTP |
| 2018 | PISM II | q07 | QUI-0205 | o | Solubilidade | B | 3 | bloco 5 | CuSO₄ que precipita (banca toma 100 mL de água como solução) |
| 2018 | PISM II | q08 | QUI-0206 | o | Nomenclatura orgânica | D | 3 | bloco 10 | quadro: sp², carbono, éter, amida, propanoato de etila |
| 2018 | PISM II | q09 | QUI-0207 | o | Concentração das soluções | E | 2 | sobra | água sanitária 2 % m/m |
| 2018 | PISM II | q10 | QUI-0208 | o | Estudo dos gases | A | 3 | bloco 3 | razão de volumes por PV = nRT |
| 2019 | PISM I | q20 | QUI-0068 | o | Propriedades periódicas | B | 3 | bloco 1 | raio e eletronegatividade no grupo 1; **raio atômico fora do programa e da apostila** (tendência explicada na resolução) |
| 2019 | PISM II | q-a1 | QUI-0182 | d | Funções orgânicas | — | 3 | bloco 10 | nifedipina: funções e terciários sp³ |
| 2019 | PISM II | q-a2 | QUI-0183 | d | Diluição e mistura de soluções | — | 3 | bloco 4 | **mistura com reação: a apostila não ensina** (sai com cálculo estequiométrico) |
| 2019 | PISM II | q16 | QUI-0177 | o | Entalpia | E | 2 | sobra | pólvora: ler a equação termoquímica |
| 2019 | PISM II | q17 | QUI-0178 | o | Estudo dos gases | C | 3 | bloco 3 | cilindro de mergulho, regra do 1/3 |
| 2019 | PISM II | q18 | QUI-0179 | o | Nomenclatura orgânica | E | 3 | bloco 11 | chocolate: sp², aromático, fórmula |
| 2019 | PISM II | q20 | QUI-0181 | o | Concentração das soluções | D | 3 | sobra | soro infantil (g/L); 1,998 g → alternativa 1,99 (banca truncou) |
| 2020 | PISM II | q-a1 | QUI-0175 | d | Lei de Hess | — | 3 | bloco 6 | calor de vaporização da água |
| 2020 | PISM II | q-a2 | QUI-0176 | d | Funções orgânicas | — | 4 | sobra | C₃H₆O: cetona, aldeído, dois éteres, álcool cíclico; **isomeria é do Módulo III** (nota) |
| 2020 | PISM II | q17 | QUI-0171 | o | Introdução à química orgânica | A | 3 | bloco 8 | glicina: **hibridização** e classificação do carbono |
| 2020 | PISM II | q18 | QUI-0172 | o | Química ambiental | E | 3 | bloco 11 | ozônio, metano, chuva ácida |
| 2020 | PISM II | q19 | QUI-0173 | o | Estudo dos gases | A | 3 | bloco 3 | tanque de H₂ em mmHg |
| 2020 | PISM II | q20 | QUI-0174 | o | Concentração das soluções | C | 3 | bloco 3 | Cr₂O₃ e K₂Cr₂O₇ a 0,001 mol/L |
| 2020 | PISM III | q-a2 | QUI-0200 | d | Cadeias carbônicas | — | 2 | bloco 9 | craqueamento do hexano: 4 fórmulas estruturais |
| 2021 | PISM II | q-a1 | QUI-0158 | d | Solubilidade | — | 3 | bloco 5 | curvas do Li₂SO₄ e KCl; 370 g/L ≈ 5 mol/L (por litro de água) |
| 2021 | PISM II | q-a2 | QUI-0159 | d | Entalpia | — | 3 | bloco 6 | Beirute: **ΔH = −50 kcal "por mol" numa equação de 2 mol**; oficial 1,75·10⁹ kcal, convenção 8,75·10⁸; aceitar as duas |
| 2021 | PISM II | q18 | QUI-0155 | o | Concentração das soluções | B | 3 | bloco 4 | fluorita para 0,9 ppm; 1,85 mg → alternativa 1,84 (arredondamento) |
| 2021 | PISM II | q19 | QUI-0156 | o | Cadeias carbônicas | C | 4 | bloco 9 | removedores de esmalte: sp, ligação de H, pi |
| 2021 | PISM II | q20 | QUI-0157 | o | Entalpia | anulada | 2 | fora | **anulada** (+1368 kJ do lado dos reagentes) |
| 2022 | PISM I | q20 | QUI-0033 | o | Geometria molecular | D | 3 | bloco 1 | BF₃ trigonal plana e BeF₂ linear |
| 2022 | PISM II | q-a1 | QUI-0121 | d | Solubilidade | — | 3 | bloco 5 | solubilidade de gases × temperatura |
| 2022 | PISM II | q-a2 | QUI-0122 | d | Lei de Hess | — | 3 | bloco 6 | ΔHf do CH₄; item A: **"CNTP" com 298 K, UFJF aceitou 48,9 L e 44,8 L** |
| 2022 | PISM II | q16 | QUI-0116 | o | Solubilidade | C | 3 | sobra | coeficientes de solubilidade: qual não satura |
| 2022 | PISM II | q18 | QUI-0118 | o | Introdução à química orgânica | B | 2 | sobra | acetileno: **hibridização sp** (a questão inteira) |
| 2022 | PISM II | q19 | QUI-0119 | o | Concentração das soluções | B | 2 | bloco 4 | diesel S10; banca toma 1 L ≈ 1 kg (real ≈ 8,5 mg) |
| 2022 | PISM II | q20 | QUI-0120 | o | Funções orgânicas | C | 2 | sobra | colchicina: amida |
| 2023 | PISM II | q-a1 | QUI-0114 | d | Diluição e mistura de soluções | — | 3 | bloco 5 | detergente 1:3; oficial arredonda 1,56·10⁻⁵ para 1,6·10⁻⁵ mol |
| 2023 | PISM II | q-a2 | QUI-0115 | d | Funções orgânicas | — | 3 | bloco 10 | do ácido propanoico ao aldeído, álcool e éster |
| 2023 | PISM II | q16 | QUI-0109 | o | Química ambiental | B | 2 | sobra | queimadas |
| 2023 | PISM II | q17 | QUI-0110 | o | Estudo dos gases | D | 3 | bloco 3 | mesmo P, V e T ⇒ mesmo número de mol |
| 2023 | PISM II | q18 | QUI-0111 | o | Introdução à química orgânica | C | 4 | bloco 8 | terpenos: funções, ligações pi, sp² |
| 2023 | PISM II | q19 | QUI-0112 | o | Concentração das soluções | E | 3 | bloco 4 | vinagre 4 %: 0,67 ≈ 0,7 mol/L |
| 2023 | PISM II | q20 | QUI-0113 | o | Entalpia | B | 2 | bloco 6 | combustão (marcar a incorreta) |
| 2023 | PISM III | q-a5 | QUI-0152 | d | Hidrocarbonetos | — | 3 | bloco 9 | hexano, combustão e benzeno |
| 2024 | PISM II | q-a1 | QUI-0083 | d | Concentração das soluções | — | 3 | bloco 4 | etanol na gasolina (% v/v) e ligação de hidrogênio |
| 2024 | PISM II | q-a2 | QUI-0084 | d | Funções orgânicas | — | 3 | bloco 10 | ésteres de aroma: ácido e álcool de origem |
| 2024 | PISM II | q16 | QUI-0078 | o | Química ambiental | D | 2 | bloco 11 | eutrofização (marcar a inadequada) |
| 2024 | PISM II | q17 | QUI-0079 | o | Concentração das soluções | C | 2 | bloco 4 | MgCl₂ da água do mar |
| 2024 | PISM II | q18 | QUI-0080 | o | Estudo dos gases | B | 3 | sobra | 10 kg de O₂, H₂ e CO: maior pressão |
| 2024 | PISM II | q19 | QUI-0081 | o | Introdução à química orgânica | A | 4 | bloco 9 | oseltamivir: **hibridização**, pi e classificação |
| 2024 | PISM II | q20 | QUI-0082 | o | Energia de ligação | D | 3 | bloco 7 | cloração do metano (−25 kcal) |
| 2025 | PISM II | q-a1 | QUI-0062 | d | Lei de Hess | — | 3 | bloco 7 | ΔHf da sacarose (−2229 kJ/mol) |
| 2025 | PISM II | q-a2 | QUI-0063 | d | Química ambiental | — | 2 | bloco 11 | limites planetários |
| 2025 | PISM II | q16 | QUI-0057 | o | Cálculo estequiométrico | E | 3 | bloco 2 | Fe + NaClO (balancear por tentativa) |
| 2025 | PISM II | q17 | QUI-0058 | o | Solubilidade | E | 3 | bloco 5 | curva do KNO₃ |
| 2025 | PISM II | q18 | QUI-0059 | o | Regra do octeto e fórmula de Lewis | A | 2 | bloco 1 | quais substâncias têm ligação iônica |
| 2025 | PISM II | q19 | QUI-0060 | o | Nomenclatura orgânica | A | 3 | bloco 11 | hidroxilisina: nome IUPAC (6 C) |
| 2025 | PISM II | q20 | QUI-0061 | o | Forças intermoleculares | D | 3 | bloco 1 | O₂ na água (dipolo-dipolo induzido) |
| 2026 | PISM II | q-a1 | QUI-0048 | d | Diluição e mistura de soluções | — | 3 | bloco 5 | diluição do HCl e **titulação (a apostila não ensina)** |
| 2026 | PISM II | q-a2 | QUI-0049 | d | Funções orgânicas | — | 3 | bloco 10 | ácido benzoico, aminas e amidas |
| 2026 | PISM II | q16 | QUI-0043 | o | Forças intermoleculares | A | 3 | bloco 1 | tensoativos e micelas |
| 2026 | PISM II | q17 | QUI-0044 | o | Mol e massa molar | C | 2 | bloco 2 | 1 mol de Al₂O₃; alternativa certa mal redigida ("102 g de massa molar") |
| 2026 | PISM II | q18 | QUI-0045 | o | Cálculo estequiométrico | B | 3 | bloco 2 | bicarbonato + ácido cítrico, volume de CO₂ |
| 2026 | PISM II | q19 | QUI-0046 | o | Mol e massa molar | D | 3 | bloco 2 | fermentação: balancear e contar moléculas |
| 2026 | PISM II | q20 | QUI-0047 | o | Energia de ligação | A | 3 | bloco 7 | combustão do metano (−806 kJ) |
| 2026 | PISM III | q09 | QUI-0095 | o | Regra do octeto e fórmula de Lewis | B | 2 | bloco 1 | Lewis do BF₃: boro com octeto incompleto |

**Do Módulo I na prova do PISM II (ficam fora deste curso):** QUI-0229 (2016 q12), QUI-0221 (2017 q06), QUI-0224 (2017 q09), QUI-0180 (2019 q19), QUI-0170 (2020 q16), QUI-0153 (2021 q16), QUI-0154 (2021 q17), QUI-0117 (2022 q17). Questões do PISM III com descritor secundário do Módulo II (QUI-0145, 0147, 0148, 0133, 0138, 0141, 0132) são do Módulo III e também ficam fora.

## 2. Raio-x da banca

### 2.1 Por capítulo e subcapítulo do cronograma (74)
| Capítulo | Subcapítulo | Oficiais | Blocos | Sobras | Fora |
|---|---|---|---|---|---|
| Propriedades e ligações (6) | Propriedades periódicas | 1 (PISM I) | 1 | 0 | 0 |
| | Regra do octeto e fórmula de Lewis | 2 | 2 | 0 | 0 |
| | Geometria molecular | 1 (PISM I) | 1 | 0 | 0 |
| | Polaridade | 0 | — | — | — |
| | Forças intermoleculares | 2 | 2 | 0 | 0 |
| | Oxirredução e Nox | 0 | — | — | — |
| Estequiometria e soluções (28) | Mol e massa molar | 2 | 2 | 0 | 0 |
| | Cálculo estequiométrico | 4 | 4 | 0 | 0 |
| | Estudo dos gases | 5 | 4 | 1 | 0 |
| | Concentração das soluções | 9 | 7 | 2 | 0 |
| | Diluição e mistura | 3 | 3 | 0 | 0 |
| | Solubilidade | 5 | 4 | 1 | 0 |
| Termoquímica (13) | Entalpia | 6 | 4 | 1 | 1 (anulada) |
| | Lei de Hess | 3 | 3 | 0 | 0 |
| | Energia de ligação | 3 | 3 | 0 | 0 |
| | Combustíveis | 1 | 1 | 0 | 0 |
| Química orgânica e ambiente (27) | Introdução à química orgânica | 8 | 7 | 1 | 0 |
| | Cadeias carbônicas | 2 (1 do PISM III) | 2 | 0 | 0 |
| | Hidrocarbonetos | 1 (PISM III) | 1 | 0 | 0 |
| | Funções orgânicas | 9 | 7 | 2 | 0 |
| | Nomenclatura orgânica | 3 | 3 | 0 | 0 |
| | Química ambiental | 4 | 3 | 1 | 0 |

### 2.2 Temas que se repetem
- **Leitura de fórmula de linhas de molécula real** (fármaco, hormônio, produto natural): funções, classificação do carbono, ligações pi, **hibridização**, fórmula molecular. Caiu em 2016, 2017, 2018, 2019, 2020, 2021, 2023, 2024 e 2026.
- **Concentração com rótulo ou contexto** (soro, vinagre, água do mar, fluoretação, diesel S10): g/L, mol/L, % e ppm com conversão de unidades (mg, µg, kg).
- **Gases com PV = nRT** desde 2018 (R em atm·L ou mmHg·L), e "mesmo P, V, T ⇒ mesmo n" (2023, 2024).
- **ΔH pelos três caminhos** (formação, Hess, energia de ligação) quase sempre como discursiva; a objetiva de entalpia costuma ser conceitual (exo/endo, sinal).
- **Curvas de solubilidade** (2021, 2022, 2025), incluindo a de gases.
- **Ambiental:** camada de ozônio, chuva ácida, queimadas, eutrofização, limites planetários (sem conta).

### 2.3 Estilo e armadilhas (das alternativas erradas)
- Enunciado longo de contexto (fármaco, notícia, Juiz de Fora), dados da tabela periódica da prova (massas com decimal: Mg 24,3; Cl 35,5; K 39,1).
- Armadilhas: unidade (mg × g × kg; mL × L; µg × mg), esquecer o coeficiente da equação, "esfria = exotérmica", trocar sp² e sp³, chamar carbonila ligada a N de amina, contar só os carbonos desenhados com letra na fórmula de linhas, confundir dipolo induzido com dipolo permanente.
- Discursivas em 3 ou 4 itens, misturando capítulos (ex.: concentração + hibridização + fórmula estrutural).

### 2.4 O que isso pede dos slides
- Fórmulas de linhas grandes, com os carbonos numerados ao clicar, e a contagem de H, pi e tipos de carbono passo a passo.
- Um slide de **hibridização pela regra prática** (só simples → sp³; uma dupla → sp²; tripla ou duas duplas → sp), se o dono aprovar (seção 6).
- Conversões de unidade sempre escritas (mg → g, mL → L), e o volume molar 22,4 L/mol com a nota de que a UFJF às vezes usa 22,7.

## 3. Blocos "Questões do PISM" (proposta)

Regras usadas: ordem dos subcapítulos do cronograma; dentro de cada um, do ano mais antigo ao mais novo (objetivas antes das discursivas no mesmo ano); nenhuma questão em dois lugares; 6 por bloco (o último de cada capítulo pode ter de 4 a 7). Numeração corrida usada na tabela: B1 = Propriedades e ligações; B2 a B5 = Estequiometria e soluções; B6 e B7 = Termoquímica; B8 a B11 = Química orgânica e ambiente.

### Propriedades e ligações · Questões do PISM · Parte 1 de 1
- QUI-0068 (PISM I 2019, q20) · Propriedades periódicas
- QUI-0059 (PISM II 2025, q18) · Regra do octeto e fórmula de Lewis
- QUI-0095 (PISM III 2026, q09) · Regra do octeto e fórmula de Lewis
- QUI-0033 (PISM I 2022, q20) · Geometria molecular
- QUI-0061 (PISM II 2025, q20) · Forças intermoleculares
- QUI-0043 (PISM II 2026, q16) · Forças intermoleculares

### Estequiometria e soluções · Questões do PISM · Parte 1 de 4
- QUI-0044 (PISM II 2026, q17) · Mol e massa molar
- QUI-0046 (PISM II 2026, q19) · Mol e massa molar
- QUI-0234 (PISM II 2016, q-a2) · Cálculo estequiométrico
- QUI-0204 (PISM II 2018, q06) · Cálculo estequiométrico
- QUI-0057 (PISM II 2025, q16) · Cálculo estequiométrico
- QUI-0045 (PISM II 2026, q18) · Cálculo estequiométrico

### Estequiometria e soluções · Questões do PISM · Parte 2 de 4
- QUI-0208 (PISM II 2018, q10) · Estudo dos gases
- QUI-0178 (PISM II 2019, q17) · Estudo dos gases
- QUI-0173 (PISM II 2020, q19) · Estudo dos gases
- QUI-0110 (PISM II 2023, q17) · Estudo dos gases
- QUI-0230 (PISM II 2016, q13) · Concentração das soluções
- QUI-0174 (PISM II 2020, q20) · Concentração das soluções

### Estequiometria e soluções · Questões do PISM · Parte 3 de 4
- QUI-0155 (PISM II 2021, q18) · Concentração das soluções
- QUI-0119 (PISM II 2022, q19) · Concentração das soluções
- QUI-0112 (PISM II 2023, q19) · Concentração das soluções
- QUI-0079 (PISM II 2024, q17) · Concentração das soluções
- QUI-0083 (PISM II 2024, q-a1) · Concentração das soluções
- QUI-0183 (PISM II 2019, q-a2) · Diluição e mistura de soluções

### Estequiometria e soluções · Questões do PISM · Parte 4 de 4
- QUI-0114 (PISM II 2023, q-a1) · Diluição e mistura de soluções
- QUI-0048 (PISM II 2026, q-a1) · Diluição e mistura de soluções
- QUI-0205 (PISM II 2018, q07) · Solubilidade
- QUI-0158 (PISM II 2021, q-a1) · Solubilidade
- QUI-0121 (PISM II 2022, q-a1) · Solubilidade
- QUI-0058 (PISM II 2025, q17) · Solubilidade

### Termoquímica · Questões do PISM · Parte 1 de 2
- QUI-0228 (PISM II 2016, q11) · Entalpia
- QUI-0209 (PISM II 2018, q-a1) · Entalpia
- QUI-0159 (PISM II 2021, q-a2) · Entalpia
- QUI-0113 (PISM II 2023, q20) · Entalpia
- QUI-0175 (PISM II 2020, q-a1) · Lei de Hess
- QUI-0122 (PISM II 2022, q-a2) · Lei de Hess

### Termoquímica · Questões do PISM · Parte 2 de 2
- QUI-0062 (PISM II 2025, q-a1) · Lei de Hess
- QUI-0226 (PISM II 2017, q-a1) · Energia de ligação
- QUI-0082 (PISM II 2024, q20) · Energia de ligação
- QUI-0047 (PISM II 2026, q20) · Energia de ligação
- QUI-0222 (PISM II 2017, q07) · Combustíveis

### Química orgânica e ambiente · Questões do PISM · Parte 1 de 4
- QUI-0231 (PISM II 2016, q14) · Introdução à química orgânica
- QUI-0223 (PISM II 2017, q08) · Introdução à química orgânica
- QUI-0227 (PISM II 2017, q-a2) · Introdução à química orgânica
- QUI-0210 (PISM II 2018, q-a2) · Introdução à química orgânica
- QUI-0171 (PISM II 2020, q17) · Introdução à química orgânica
- QUI-0111 (PISM II 2023, q18) · Introdução à química orgânica

### Química orgânica e ambiente · Questões do PISM · Parte 2 de 4
- QUI-0081 (PISM II 2024, q19) · Introdução à química orgânica
- QUI-0200 (PISM III 2020, q-a2) · Cadeias carbônicas
- QUI-0156 (PISM II 2021, q19) · Cadeias carbônicas
- QUI-0152 (PISM III 2023, q-a5) · Hidrocarbonetos
- QUI-0232 (PISM II 2016, q15) · Funções orgânicas
- QUI-0233 (PISM II 2016, q-a1) · Funções orgânicas

### Química orgânica e ambiente · Questões do PISM · Parte 3 de 4
- QUI-0225 (PISM II 2017, q10) · Funções orgânicas
- QUI-0182 (PISM II 2019, q-a1) · Funções orgânicas
- QUI-0115 (PISM II 2023, q-a2) · Funções orgânicas
- QUI-0084 (PISM II 2024, q-a2) · Funções orgânicas
- QUI-0049 (PISM II 2026, q-a2) · Funções orgânicas
- QUI-0206 (PISM II 2018, q08) · Nomenclatura orgânica

### Química orgânica e ambiente · Questões do PISM · Parte 4 de 4
- QUI-0179 (PISM II 2019, q18) · Nomenclatura orgânica
- QUI-0060 (PISM II 2025, q19) · Nomenclatura orgânica
- QUI-0172 (PISM II 2020, q18) · Química ambiental
- QUI-0078 (PISM II 2024, q16) · Química ambiental
- QUI-0063 (PISM II 2025, q-a2) · Química ambiental

## Sobras para as partes (9)
- QUI-0080 (PISM II 2024, q18) · Estudo dos gases: 10 kg de O₂, H₂ e CO: maior pressão
- QUI-0207 (PISM II 2018, q09) · Concentração das soluções: água sanitária 2 % m/m
- QUI-0181 (PISM II 2019, q20) · Concentração das soluções: soro infantil (g/L); 1,998 g → alternativa 1,99 (banca truncou)
- QUI-0116 (PISM II 2022, q16) · Solubilidade: coeficientes de solubilidade: qual não satura
- QUI-0177 (PISM II 2019, q16) · Entalpia: pólvora: ler a equação termoquímica
- QUI-0118 (PISM II 2022, q18) · Introdução à química orgânica: acetileno: **hibridização sp** (a questão inteira)
- QUI-0176 (PISM II 2020, q-a2) · Funções orgânicas: C₃H₆O: cetona, aldeído, dois éteres, álcool cíclico; **isomeria é do Módulo III** (nota)
- QUI-0120 (PISM II 2022, q20) · Funções orgânicas: colchicina: amida
- QUI-0109 (PISM II 2023, q16) · Química ambiental: queimadas

- **Fora (1):** QUI-0157 (PISM II 2021, q20), anulada.

### 3.1 Modelo por subcapítulo (sem gêmeas; nunca `ae-portal`)

Contagem dos lotes em `apostilas/questoes/modelos/pism2/quimica/` (banco: "Modelo PISM II" nos lotes base e n1/n2; "Modelo Livros" nos lotes `ex-` e `sala-`).

| Subcapítulo do cronograma | Base | n1/n2 | Livros (ex) | Sala | Total |
|---|---|---|---|---|---|
| Propriedades periódicas | 0 | 40 | 2 | 0 | 42 |
| Regra do octeto e Lewis (banco: Ligação iônica + Ligação covalente) | 10 | 80 | 13 | 1 | 104 |
| Geometria molecular | 10 | 40 | 9 | 2 | 61 |
| Polaridade | 0 | 60 | 16 | 4 | 80 |
| Forças intermoleculares | 10 | 80 | 18 | 4 | 112 |
| Oxirredução e Nox | 0 | 40 | 28 | 2 | 70 |
| Mol e massa molar | 10 | 60 | 65 | 11 | 146 |
| Leis ponderais (se entrar) | 0 | 40 | 9 | 2 | 51 |
| Cálculo estequiométrico | 10 | 40 | 66 | 5 | 121 |
| Estudo dos gases | 10 | 0 | 80 | 23 | 113 |
| Concentração | 10 | 80 | 63 | 12 | 165 |
| Diluição e mistura | 10 | 20 | 24 | 5 | 59 |
| Solubilidade | 10 | 60 | 22 | 2 | 94 |
| Entalpia | 10 | 100 | 38 | 5 | 153 |
| Lei de Hess | 10 | 20 | 21 | 5 | 56 |
| Energia de ligação | 10 | 20 | 8 | 1 | 39 |
| Combustíveis | 10 | 40 | 19 | 2 | 71 |
| Introdução à orgânica | 10 | 40 | 17 | 0 | 67 |
| Cadeias carbônicas | 10 | 40 | 19 | 0 | 69 |
| Hidrocarbonetos | 0 | 80 | 27 | 0 | 107 |
| Funções orgânicas | 10 | 80 | 58 | 0 | 148 |
| Nomenclatura orgânica | 10 | 40 | 34 | 0 | 84 |
| Química ambiental | 10 | 80 | 13 | 0 | 103 |

- **Aperto:** nenhum subcapítulo com menos de 39. Os lotes de Gases não têm n1/n2 (só base e Livros). Hibridização: **nenhuma Modelo** (os lotes de Geometria e Introdução avisam que a teoria não ensina).
- Os lotes `pism2-quimica-oxidos`, `-sais`, `-reacoes-inorganicas`, `-estados-fisicos` (Modelo PISM I) e `-isomeria` (Modelo PISM III), 42 questões, estão na pasta do PISM II mas **não servem para estes slides**.

## 4. Gabaritos conferidos com conta (Python, 07/12/2026)

- 20 objetivas: QUI-0230, 0222, 0204, 0205, 0207, 0208, 0178, 0181, 0173, 0174, 0155, 0119, 0112, 0079, 0082, 0057, 0044, 0045, 0046, 0047. Todas batem.
- 14 discursivas: QUI-0226, 0227, 0209, 0183, 0175, 0159, 0122, 0114, 0083, 0062, 0048, 0234, 0121, 0158. Todas batem com a resposta oficial.
- **Ressalvas (para a resolução do professor):**
  - QUI-0181: a conta dá 1,998 g; a alternativa é 1,99 (a banca truncou);
  - QUI-0155: 1,85 mg; a alternativa é 1,84 (arredondamento das massas);
  - QUI-0119: a banca toma 1 L de diesel = 1 kg; com a densidade real (≈ 0,85 kg/L) seriam ≈ 8,5 mg;
  - QUI-0112: 0,67 mol/L, a alternativa diz 0,7;
  - QUI-0234 d: a resposta oficial usa 22,7 L/mol (113,5 mL); com 22,4 L/mol (o da apostila) dá 112 mL. QUI-0226 b: a oficial aceita 224 L ou 227 L;
  - QUI-0159: a oficial (1,75·10⁹ kcal) lê −50 kcal por mol de NH₄NO₃; pela convenção (ΔH da equação, 2 mol) dá 8,75·10⁸ kcal;
  - QUI-0122 A: 48,9 L pelos dados (298 K) ou 44,8 L nas CNTP; as duas aceitas;
  - QUI-0114: 1,5625·10⁻⁵ mol e 3,125·10⁻⁵ mol/L; a oficial arredonda para 1,6·10⁻⁵ e 3,2·10⁻⁵;
  - QUI-0158 B e QUI-0205: a banca trata "100 mL de água" como volume de solução (aproximação);
  - QUI-0209: o ΔHf do KClO₃ impresso é +315 kJ/mol (o real é ≈ −398); a conta usa o dado da prova (−11 176 kJ).

## 5. Falhas encontradas
- **Banco:** nenhuma. Os 74 códigos, gabaritos (a anulada está sem gabarito, certo) e fontes conferem; as Modelo de Química do PISM II estão com a fonte certa.
- **Cérebro:** o `plano.md` da apostila diz "Hibridização fora do programa", mas a banca cobra quase todo ano (seção 6). A `ordem.md` do AE (26/10/2026) não tem Gases nem Leis ponderais, que a apostila tem (5.5 e 5.2); e a ordem da orgânica na apostila (Introdução, Nomenclatura, Cadeias, Hidrocarbonetos, Funções) é diferente da do cronograma e do AE (Introdução, Cadeias, Hidrocarbonetos, Funções, Nomenclatura). Só listado: quem decide a ordem é o estudo do edital.

## 6. Decisões do dono (cada uma com recomendação)
1. **Hibridização** (recomendação: **um slide de regra prática** em Introdução à química orgânica, junto de "Ligações simples, duplas e triplas", com a nota "além do programa, mas a UFJF cobra quase todo ano"; sem ele, 3 objetivas e itens de outras 9 ficam sem base).
2. Blocos: 11, com 64 oficiais (recomendação: os da seção 3).
3. QUI-0157 fora (anulada); QUI-0122 e QUI-0159 no bloco com duplo resultado explicado; QUI-0209 no bloco com a nota do ΔHf; QUI-0176 (isomeria) como sobra com nota; QUI-0183 e QUI-0048 no bloco com a nota "a apostila não traz mistura com reação nem titulação; sai com cálculo estequiométrico".
4. As três do PISM III e as duas do PISM I entram (fonte no slide "PISM III 2020", "PISM I 2019" etc.); sem elas, Propriedades periódicas, Geometria molecular, Cadeias e Hidrocarbonetos ficariam quase sem oficial.
