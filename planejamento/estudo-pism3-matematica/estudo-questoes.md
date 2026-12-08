# Matemática do PISM III · estudo das questões oficiais (08/12/2026)

- **Data:** 08/12/2026. Estudo só de leitura: nenhuma parte criada, `cronograma.json` sem mudança, nada gravado no sistema.
- **Fontes lidas:**
  - `quarks-cerebro/apostilas/questoes/oficiais/pism3/<ano>/dia1-matematica.md` (2016 a 2026) e as provas de Matemática do PISM I e do PISM II, para achar o Módulo III que caiu nelas (descritor `PISM3-MAT` e fonte "PISM III (prova do PISM I)");
  - `apostilas/programas/matematica-pism.txt`, págs. 113 a 115 (Módulo III); `apostilas/pism3/matematica/plano.md` e os títulos das lições de `cap01` a `cap05`;
  - `apostilas/pism3/matematica/portal/QUESTOES-PROBLEMA.md` (Teoria do Portal, 23/11/2026) e `apostilas/raio-x-provas.md`;
  - os lotes de `apostilas/questoes/modelos/pism3/matematica/` (49 arquivos; sem `ae-portal` e sem gêmeas);
  - `planejamento/cronograma.json` (`pism3/matematica`: 3 capítulos, 23 partes, nenhum bloco) e os slides de `aulas/matematica/pism1` e `pism2` (o que já foi usado).
- **Banco:** os códigos, gabaritos, anos e fontes saíram dos arquivos do cérebro, que são a fonte da gravação no banco; a cópia do sistema não foi baixada nesta etapa.
- **Contas:** 77 conferências em Python (os gabaritos de todas as objetivas e as respostas numéricas das discursivas), em `/tmp/claude-0/s/833791140277/scratchpad/mat3/contas.py`. Todas batem.

## Resumo em 10 linhas
1. Há **116 oficiais** com assunto do Módulo III no banco: 111 da prova do PISM III (2016 a 2026; 10 por ano, 11 em 2024 por causa da variante do caderno de Economia) e 5 de logaritmo da prova do PISM I (2016 a 2022, edital antigo). A prova do PISM II não traz Módulo III.
2. **Só 78 são do edital atual.** O Módulo III de hoje cobra sistemas lineares, logaritmos e função logarítmica, geometria analítica de ponto e reta, contagem e probabilidade. A apostila segue só isso (11 subcapítulos).
3. **Fora (38):** Polinômios 20 e Circunferência 10 (a prova cobrou até 2025, edital antigo; etiqueta "fora do edital do PISM III" no banco), 5 de ponto e reta com assunto fora (circunferência, distância de ponto a reta, determinante), a anulada MAT-0268, a variante MAT-0162 e a MAT-0213 (Módulo I, já nos slides do PISM I).
4. **Por capítulo (78):** Álgebra 29 (Sistemas 2x2 6, Sistemas lineares 16, Logaritmos 2, Função logarítmica 5), Geometria analítica 20 (Ponto e distância 8, Reta 12), Combinatória e probabilidade 29 (Contagem 6, Permutações 5, Arranjos e combinações 8, Probabilidade 9, Probabilidade condicional 1).
5. **Logaritmo quase não caiu na prova do PISM III:** só em 2026 (MAT-0114 e 0120). As outras 5 são da prova do PISM I.
6. **Proposta: 11 blocos com 65 oficiais** (Álgebra 4, Geometria analítica 3, Combinatória e probabilidade 4); **13 sobras** para as partes.
7. **Item fora do edital** em 4 questões que ficam (nota ou o item sai): MAT-0276 (III), 0271 (c), 0222 (B), 0173 (B). Duas de área (MAT-0270, 0168) resolvidas sem determinante.
8. Problemas já avisados no banco: MAT-0285 (resposta oficial com dois erros de digitação), 0121, 0112 (figura sem escala), 0160, 0162. Nenhum duplo gabarito. Nenhuma conta errada.
9. **Modelo para as partes:** de 55 a 115 por subcapítulo do edital (sem aperto); Probabilidade condicional tem 55 Modelo, mas só 1 oficial.
10. Falhas (só listadas, seção 5): cronograma de 23 partes com subcapítulos fora do edital; lotes fora do edital na pasta de Modelo; o AE do 3º ano tem unidades fora do edital do PISM (não é falha: o AE segue a escola).

## 1. Todas as oficiais (116)
| Ano | Prova | Item | Código | Tipo | Gab. | Nível | Subcapítulo (apostila) | Destino |
|---|---|---|---|---|---|---|---|---|
| 2016 | I | mat-a1 | MAT-0127 | dis | (disc.) | 3 | Função logarítmica | bloco |
| 2016 | III | mat-a1 | MAT-0281 | dis | (disc.) | 4 | Polinômios | fora do edital (polinômios) |
| 2016 | III | mat-a2 | MAT-0282 | dis | (disc.) | 3 | Ponto e distância | bloco |
| 2016 | III | mat-a3 | MAT-0283 | dis | (disc.) | 4 | Circunferência | fora do edital (circunferência) |
| 2016 | III | mat-a4 | MAT-0284 | dis | (disc.) | 4 | Sistemas lineares | bloco |
| 2016 | III | mat-a5 | MAT-0285 | dis | (disc.) | 4 | Princípio fundamental da contagem | bloco |
| 2016 | III | q16 | MAT-0276 | obj | A | 3 | Reta | bloco |
| 2016 | III | q17 | MAT-0277 | obj | D | 4 | Polinômios | fora do edital (polinômios) |
| 2016 | III | q18 | MAT-0278 | obj | C | 3 | Polinômios | fora do edital (polinômios) |
| 2016 | III | q19 | MAT-0279 | obj | E | 3 | Sistemas lineares | bloco |
| 2016 | III | q20 | MAT-0280 | obj | B | 3 | Probabilidade | bloco |
| 2017 | I | mat-a2 | MAT-0111 | dis | (disc.) | 3 | Função logarítmica | sobra |
| 2017 | I | q11 | MAT-0105 | obj | C | 3 | Logaritmos | bloco |
| 2017 | III | mat-a1 | MAT-0271 | dis | (disc.) | 4 | Reta | bloco |
| 2017 | III | mat-a2 | MAT-0272 | dis | (disc.) | 4 | Polinômios | fora do edital (polinômios) |
| 2017 | III | mat-a3 | MAT-0273 | dis | (disc.) | 3 | Sistemas lineares | bloco |
| 2017 | III | mat-a4 | MAT-0274 | dis | (disc.) | 4 | Arranjos e combinações | sobra |
| 2017 | III | mat-a5 | MAT-0275 | dis | (disc.) | 4 | Probabilidade | bloco |
| 2017 | III | q16 | MAT-0266 | obj | B | 3 | Sistemas lineares | bloco |
| 2017 | III | q17 | MAT-0267 | obj | D | 2 | Arranjos e combinações | bloco |
| 2017 | III | q18 | MAT-0268 | obj | anulada | 3 | Reta | fora: anulada (pede ângulo agudo; a resposta é π/2) |
| 2017 | III | q19 | MAT-0269 | obj | E | 2 | Polinômios | fora do edital (polinômios) |
| 2017 | III | q20 | MAT-0270 | obj | B | 2 | Ponto e distância | bloco |
| 2018 | III | mat-a1 | MAT-0261 | dis | (disc.) | 3 | Circunferência | fora do edital (circunferência) |
| 2018 | III | mat-a2 | MAT-0262 | dis | (disc.) | 3 | Permutações | sobra |
| 2018 | III | mat-a3 | MAT-0263 | dis | (disc.) | 4 | Polinômios | fora do edital (polinômios) |
| 2018 | III | mat-a4 | MAT-0264 | dis | (disc.) | 3 | Sistemas lineares | sobra |
| 2018 | III | mat-a5 | MAT-0265 | dis | (disc.) | 4 | Princípio fundamental da contagem | bloco |
| 2018 | III | q16 | MAT-0256 | obj | B | 3 | Reta | fora: fora do edital (circunferência e distância de ponto a reta) |
| 2018 | III | q17 | MAT-0257 | obj | D | 2 | Polinômios | fora do edital (polinômios) |
| 2018 | III | q18 | MAT-0258 | obj | E | 2 | Reta | bloco |
| 2018 | III | q19 | MAT-0259 | obj | D | 2 | Arranjos e combinações | bloco |
| 2018 | III | q20 | MAT-0260 | obj | A | 3 | Sistemas lineares | bloco |
| 2019 | I | q13 | MAT-0086 | obj | D | 3 | Função logarítmica | bloco |
| 2019 | III | mat-a1 | MAT-0237 | dis | (disc.) | 4 | Polinômios | fora do edital (polinômios) |
| 2019 | III | mat-a2 | MAT-0238 | dis | (disc.) | 3 | Sistemas lineares 2x2 | bloco |
| 2019 | III | mat-a3 | MAT-0239 | dis | (disc.) | 3 | Arranjos e combinações | bloco |
| 2019 | III | mat-a4 | MAT-0240 | dis | (disc.) | 3 | Ponto e distância | fora: fora do edital (circunferência e área pelo determinante) |
| 2019 | III | mat-a5 | MAT-0241 | dis | (disc.) | 4 | Reta | bloco |
| 2019 | III | q16 | MAT-0232 | obj | D | 2 | Sistemas lineares 2x2 | bloco |
| 2019 | III | q17 | MAT-0233 | obj | B | 3 | Probabilidade | bloco |
| 2019 | III | q18 | MAT-0234 | obj | C | 3 | Polinômios | fora do edital (polinômios) |
| 2019 | III | q19 | MAT-0235 | obj | E | 4 | Reta | fora: fora do edital (centro da circunferência) |
| 2019 | III | q20 | MAT-0236 | obj | A | 3 | Princípio fundamental da contagem | bloco |
| 2020 | III | mat-a1 | MAT-0220 | dis | (disc.) | 3 | Sistemas lineares | bloco |
| 2020 | III | mat-a2 | MAT-0221 | dis | (disc.) | 3 | Arranjos e combinações | bloco |
| 2020 | III | mat-a3 | MAT-0222 | dis | (disc.) | 3 | Ponto e distância | sobra |
| 2020 | III | mat-a4 | MAT-0223 | dis | (disc.) | 3 | Polinômios | fora do edital (polinômios) |
| 2020 | III | mat-a5 | MAT-0224 | dis | (disc.) | 4 | Circunferência | fora do edital (circunferência) |
| 2020 | III | q16 | MAT-0215 | obj | E | 2 | Sistemas lineares 2x2 | bloco |
| 2020 | III | q17 | MAT-0216 | obj | A | 4 | Princípio fundamental da contagem | bloco |
| 2020 | III | q18 | MAT-0217 | obj | B | 3 | Polinômios | fora do edital (polinômios) |
| 2020 | III | q19 | MAT-0218 | obj | B | 3 | Ponto e distância | bloco |
| 2020 | III | q20 | MAT-0219 | obj | D | 3 | Probabilidade | bloco |
| 2021 | III | mat-a1 | MAT-0210 | dis | (disc.) | 2 | Sistemas lineares 2x2 | bloco |
| 2021 | III | mat-a2 | MAT-0211 | dis | (disc.) | 2 | Princípio fundamental da contagem | sobra |
| 2021 | III | mat-a3 | MAT-0212 | dis | (disc.) | 3 | Probabilidade | sobra |
| 2021 | III | mat-a4 | MAT-0213 | dis | (disc.) | 3 | Equações do 2º grau | fora: Módulo I na prova do PISM III; já nos slides do PISM I (algebra-pism) |
| 2021 | III | mat-a5 | MAT-0214 | dis | (disc.) | 2 | Sistemas lineares 2x2 | sobra |
| 2021 | III | q16 | MAT-0205 | obj | A | 3 | Circunferência | fora do edital (circunferência) |
| 2021 | III | q17 | MAT-0206 | obj | E | 3 | Reta | fora: fora do edital (distância entre retas paralelas) |
| 2021 | III | q18 | MAT-0207 | obj | B | 4 | Circunferência | fora do edital (circunferência) |
| 2021 | III | q19 | MAT-0208 | obj | A | 3 | Sistemas lineares | bloco |
| 2021 | III | q20 | MAT-0209 | obj | D | 4 | Polinômios | fora do edital (polinômios) |
| 2022 | I | q13 | MAT-0051 | obj | E | 3 | Função logarítmica | bloco |
| 2022 | III | mat-a1 | MAT-0186 | dis | (disc.) | 2 | Probabilidade | sobra |
| 2022 | III | mat-a2 | MAT-0187 | dis | (disc.) | 3 | Reta | fora: fora do edital (centros de circunferências) |
| 2022 | III | mat-a3 | MAT-0188 | dis | (disc.) | 3 | Polinômios | fora do edital (polinômios) |
| 2022 | III | mat-a4 | MAT-0189 | dis | (disc.) | 2 | Sistemas lineares | sobra |
| 2022 | III | mat-a5 | MAT-0190 | dis | (disc.) | 3 | Reta | sobra |
| 2022 | III | q16 | MAT-0181 | obj | E | 3 | Circunferência | fora do edital (circunferência) |
| 2022 | III | q17 | MAT-0182 | obj | C | 3 | Reta | bloco |
| 2022 | III | q18 | MAT-0183 | obj | B | 2 | Permutações | bloco |
| 2022 | III | q19 | MAT-0184 | obj | D | 2 | Reta | bloco |
| 2022 | III | q20 | MAT-0185 | obj | D | 2 | Sistemas lineares | bloco |
| 2023 | III | mat-a1 | MAT-0169 | dis | (disc.) | 3 | Circunferência | fora do edital (circunferência) |
| 2023 | III | mat-a2 | MAT-0170 | dis | (disc.) | 4 | Probabilidade | bloco |
| 2023 | III | mat-a3 | MAT-0171 | dis | (disc.) | 3 | Polinômios | fora do edital (polinômios) |
| 2023 | III | mat-a4 | MAT-0172 | dis | (disc.) | 3 | Sistemas lineares | sobra |
| 2023 | III | mat-a5 | MAT-0173 | dis | (disc.) | 4 | Reta | sobra |
| 2023 | III | q16 | MAT-0164 | obj | C | 3 | Sistemas lineares | bloco |
| 2023 | III | q17 | MAT-0165 | obj | A | 2 | Arranjos e combinações | bloco |
| 2023 | III | q18 | MAT-0166 | obj | A | 3 | Circunferência | fora do edital (circunferência) |
| 2023 | III | q19 | MAT-0167 | obj | C | 4 | Polinômios | fora do edital (polinômios) |
| 2023 | III | q20 | MAT-0168 | obj | E | 3 | Ponto e distância | bloco |
| 2024 | III | mat-a1 | MAT-0158 | dis | (disc.) | 3 | Circunferência | fora do edital (circunferência) |
| 2024 | III | mat-a2 | MAT-0159 | dis | (disc.) | 3 | Reta | bloco |
| 2024 | III | mat-a3 | MAT-0160 | dis | (disc.) | 2 | Princípio fundamental da contagem | bloco |
| 2024 | III | mat-a4 | MAT-0161 | dis | (disc.) | 3 | Sistemas lineares | bloco |
| 2024 | III | mat-a5 | MAT-0163 | dis | (disc.) | 3 | Polinômios | fora do edital (polinômios) |
| 2024 | III | mat-eco-a4 | MAT-0162 | dis | (disc.) | 3 | Sistemas lineares | fora: variante do caderno de Economia da MAT-0161 (redação ambígua); usar só a 0161 |
| 2024 | III | q16 | MAT-0153 | obj | C | 3 | Polinômios | fora do edital (polinômios) |
| 2024 | III | q17 | MAT-0154 | obj | C | 3 | Sistemas lineares 2x2 | bloco |
| 2024 | III | q18 | MAT-0155 | obj | D | 4 | Probabilidade condicional | bloco |
| 2024 | III | q19 | MAT-0156 | obj | E | 3 | Ponto e distância | bloco |
| 2024 | III | q20 | MAT-0157 | obj | A | 3 | Arranjos e combinações | bloco |
| 2025 | III | mat-a1 | MAT-0148 | dis | (disc.) | 3 | Polinômios | fora do edital (polinômios) |
| 2025 | III | mat-a2 | MAT-0149 | dis | (disc.) | 3 | Circunferência | fora do edital (circunferência) |
| 2025 | III | mat-a3 | MAT-0150 | dis | (disc.) | 4 | Polinômios | fora do edital (polinômios) |
| 2025 | III | mat-a4 | MAT-0151 | dis | (disc.) | 3 | Probabilidade | bloco |
| 2025 | III | mat-a5 | MAT-0152 | dis | (disc.) | 4 | Permutações | bloco |
| 2025 | III | q16 | MAT-0143 | obj | A | 3 | Reta | bloco |
| 2025 | III | q17 | MAT-0144 | obj | B | 4 | Arranjos e combinações | bloco |
| 2025 | III | q18 | MAT-0145 | obj | C | 3 | Polinômios | fora do edital (polinômios) |
| 2025 | III | q19 | MAT-0146 | obj | E | 3 | Sistemas lineares | bloco |
| 2025 | III | q20 | MAT-0147 | obj | C | 4 | Ponto e distância | bloco |
| 2026 | III | mat-a1 | MAT-0117 | dis | (disc.) | 3 | Ponto e distância | bloco |
| 2026 | III | mat-a2 | MAT-0118 | dis | (disc.) | 3 | Permutações | bloco |
| 2026 | III | mat-a3 | MAT-0119 | dis | (disc.) | 4 | Sistemas lineares | bloco |
| 2026 | III | mat-a4 | MAT-0120 | dis | (disc.) | 3 | Função logarítmica | bloco |
| 2026 | III | mat-a5 | MAT-0121 | dis | (disc.) | 3 | Reta | bloco |
| 2026 | III | q16 | MAT-0112 | obj | A | 4 | Reta | bloco |
| 2026 | III | q17 | MAT-0113 | obj | D | 3 | Sistemas lineares | bloco |
| 2026 | III | q18 | MAT-0114 | obj | C | 3 | Logaritmos | bloco |
| 2026 | III | q19 | MAT-0115 | obj | B | 3 | Permutações | bloco |
| 2026 | III | q20 | MAT-0116 | obj | E | 3 | Probabilidade | bloco |

## 2. Blocos e sobras (proposta)
Ordem: subcapítulos da apostila (Sistemas 2x2, Sistemas lineares, Logaritmos, Função logarítmica; Ponto e distância, Reta; Contagem, Permutações, Arranjos e combinações, Probabilidade, Probabilidade condicional) e, dentro, do ano mais antigo ao mais novo. A lista completa, com as notas de cada questão, está em `planejamento/questoes-pism3-matematica.md`; o formato do campo `questoes`, em `questoes-cronograma.json`.

| Capítulo | Oficiais do edital | Blocos | Nos blocos | Sobras |
|---|---|---|---|---|
| Álgebra | 29 | 4 | 24 | 5 (MAT-0214, 0264, 0189, 0172, 0111) |
| Geometria analítica | 20 | 3 | 17 | 3 (MAT-0222, 0173, 0190) |
| Combinatória e probabilidade | 29 | 4 | 24 | 5 (MAT-0211, 0262, 0274, 0186, 0212) |
| **Total** | **78** | **11** | **65** | **13** |

- As sobras foram escolhidas entre os subcapítulos com mais oficiais (Sistemas lineares, Reta, Contagem, Probabilidade) e as que têm um item fora do edital (MAT-0222, 0173), que cabem melhor numa parte com nota do que num bloco.
- Logaritmos tem só 2 oficiais e Probabilidade condicional só 1: todas vão para o bloco; as partes desses subcapítulos usam Modelo.

## 3. Modelo por subcapítulo (para as partes)
Contagem dos lotes de `modelos/pism3/matematica/` (base, n1/n2 e exercícios em sala). Nunca `ae-portal` nem gêmeas.

| Subcapítulo | Base | n1/n2 | Sala | Total |
|---|---|---|---|---|
| Sistemas lineares 2x2 | 10 | 80 | 0 | 90 |
| Sistemas lineares | 10 | 40 | 5 | 55 (1 fora: MAT-14008, três planos) |
| Logaritmos | 10 | 80 | 17 | 107 |
| Função logarítmica | 10 | 40 | 5 | 55 |
| Ponto e distância | 30 | 40 | 8 | 78 (conferir: os de baricentro, alinhamento e área pelo determinante ficam fora) |
| Reta | 10 | 80 | 25 | 115 |
| Princípio fundamental da contagem | 10 | 60 | 7 | 77 |
| Permutações | 10 | 60 | 6 | 76 |
| Arranjos e combinações | 10 | 60 | 9 | 79 |
| Probabilidade | 7 | 37 | 13 | 57 |
| Probabilidade condicional | 3 | 43 | 9 | 55 |

- **Sem aperto.** Não usar: Circunferência (30, todas fora do edital), Polinômios (10, fora), Divisibilidade (10) e Equações do 2º grau (10), que são de outro módulo.

## 4. Problemas nas questões que entram
- **MAT-0279** (2016 q19): "Durante uma aula de matemática" → "atividade" no slide; monta o sistema pela divisão euclidiana (PISM I).
- **MAT-0276** (2016 q16): afirmação III é distância de ponto a reta (fora); dá para descartar pelo absurdo (10 unidades para pontos a menos de 5 de distância), com nota.
- **MAT-0271** (2017 discursiva 1): item c pede a circunferência (fora): no slide, itens a e b.
- **MAT-0270** (2017 q20) e **MAT-0168** (2023 q20): área sem determinante (base × altura; retângulo envolvente).
- **MAT-0222** (2020 discursiva 3): item B (baricentro, fora) e "omo" na resposta oficial (texto oficial, fica).
- **MAT-0173** (2023 discursiva 5): item B (ângulo entre retas, fora).
- **MAT-0285** (2016 discursiva 5): resposta oficial com 4·4 no lugar de 4·5 e "algarismo b" no lugar de c (aviso no banco).
- **MAT-0121** (2026 discursiva 5): "paralelas" quer dizer distintas (a = 1); a = 2 dá coincidentes.
- **MAT-0112** (2026 q16): figura sem escala; resolve-se por eliminação.
- **MAT-0160** (2024 discursiva 3): ambiguidade leve (gabarito usa 25 senhas).
- Contas conferidas que vale lembrar: MAT-0216 (48 senhas, contadas por força bruta), MAT-0155 (3/32), MAT-0168 (36), MAT-0147 ((0, 4)), MAT-0117 (M(9, 7), N(3, −3), MN = 2√34), MAT-0172 (35, 40 e 120 calças), MAT-0264 (lápis 2, borracha 2,50, caneta 1, mochila 46).

## 5. Falhas encontradas (só listadas)
- `planejamento/cronograma.json` (`pism3/matematica`): 23 partes com Números complexos, Polinômios, Equações polinomiais, Circunferência e Cônicas, que não são do edital do Módulo III nem da apostila; faltam Probabilidade condicional e Função logarítmica como parte própria. Refazer pela apostila (trabalho do estudo do edital).
- `apostilas/questoes/modelos/pism3/matematica/`: 60 Modelo de Circunferência e Polinômios (fora do edital) e 20 de Divisibilidade e Equações do 2º grau (Módulo I) estão na pasta do PISM III.
- O AE do 3º ano (`apostilas/ae/pism3/matematica/ordem.md`) tem Função modular, Composta e inversa, Complexos, Polinômios, Circunferência e Cônicas: segue a escola, não o PISM; não é falha, mas os slides não devem seguir essa lista.
