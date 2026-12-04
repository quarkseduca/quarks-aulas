# Estudo: slides de Física do PISM I frente ao padrão atual do Quarks

Data: 04/12/2026. Só estudo: nenhum arquivo dos repositórios foi editado e nenhum commit foi feito.

**Fontes usadas**
- `quarks-aulas`: branch `claude/nifty-hawking-xye2xh`, igual ao `origin/main` (3894a40, 13/11/2026).
- **Cuidado: os clones locais do cérebro e da gestão estão velhos.** O `quarks-cerebro` local parou em 03/11/2026 (a416e04f9) e o `origin/main` está em 04/12/2026. A `quarks-gestao` local parou em 03/11/2026 (gestão 24.20) e o `origin/main` está em 24/11/2026. Para a apostila, as questões e as decisões, li o **`origin/main` do cérebro** (com `git archive`, sem mexer no clone).
- Fatos novos que pesam aqui:
  - **08/11/2026:** a teoria inteira da Física do PISM I foi refeita (`apostilas/pism1/fisica/plano.md`).
  - Pendência aberta em `pendencias.md` (linha 518): "Slides da Física do PISM I: a teoria mudou toda; revisar os slides de cada capítulo".
  - **Auditoria geral de 13/11/2026** (`analises/2026-11-13-auditoria-geral/areas/a02-aulas-conteudo.md`), achados sl-01 a sl-13 sobre os slides. Dela saiu a verificação automática (sl-01, já feita). sl-10 e sl-13 citam diretamente os arquivos do PISM I.

---

## 1. Os 9 arquivos do PISM I, um por um

### Visão geral

| Arquivo | Telas | Questões (código no banco) | De onde vêm as questões | Animação de conteúdo | Recomendação |
|---|---|---|---|---|---|
| `grandezas-1.html` | 18 | FIS-5028, FIS-5033, FIS-5040 | **gêmeas do Portal do AE** (`ae-portal-grandezas-e-unidades-f1`, etiqueta `ae-portal`) | nenhuma | **Ajustar forte** (trocar as 3 questões) |
| `grandezas-2.html` | 12 | FIS-5030, FIS-5042, FIS-5043 | **gêmeas do Portal do AE** (mesmo lote) | nenhuma | **Ajustar forte** (trocar as 3 questões) |
| `notacao-1.html` | 13 | FIS-1527 (m001), FIS-1528 (m002), FIS-1532 (m006) | Modelo PISM `pism1-fisica-notacao-cientifica-e-ordem-de-grandeza` | nenhuma | Ajustar |
| `notacao-2.html` | 16 | FIS-1530 (m004), FIS-1531 (m005), FIS-1533 (m007) | Modelo PISM, mesmo lote | nenhuma | Ajustar (falta teoria nova) |
| `vetores-1.html` | 20 | FIS-1538 (m002), FIS-1539 (m003), FIS-1540 (m004) | Modelo PISM `pism1-fisica-vetores` | só a seta que se desenha uma vez (`vtTraca`/`vtPonta`) | Ajustar (falta um bloco de teoria nova; rever a divisão) |
| `vetores-2.html` | 17 | FIS-1541 (m005), FIS-1542 (m006), FIS-1543 (m007) | Modelo PISM, mesmo lote | só a seta que se desenha uma vez | Ajustar leve |
| `fundamentos-pism.html` | 4 | FIS-0323 (PISM I 2017 q11), FIS-0313 (PISM I 2018 q15) | oficiais: são **todas** as oficiais do capítulo Fundamentos de 2016 a 2026 | — (bloco de questões) | **Manter** (ajuste mínimo) |
| `mu-1.html` | 17 | FIS-1227 (m001), FIS-1228 (m002) | Modelo PISM `pism1-fisica-movimento-uniforme` | sim: `mu-pistas` (JS) e carrinhos `vai-dir`/`vai-esq` | **Manter** com ajuste leve |
| `animacoes-mu.js` | — | — | — | `mu-pistas`: duas pistas (MU a 20 m/s contra acelerado), respeita "reduzir movimento" | **Manter** |

Como conferi os códigos: comparei o enunciado de cada questão dos slides com os 2.462 enunciados dos lotes do PISM I no cérebro (Modelo, AE Portal e oficiais 2016 a 2026). Usei o texto normalizado e, quando dava, também o gabarito.
- Todas as 20 questões têm par, com o mesmo gabarito.
- 16 têm enunciado idêntico (similaridade 1,00). FIS-5043, FIS-1540, FIS-1541 e FIS-1542 ficaram entre 0,73 e 0,91: a figura foi descrita em texto ou a redação foi ajustada.

O que vale para todos os arquivos (já conferido):
- capa no começo e capa "A seguir" no fim;
- `data-nome` em toda tela e notas em toda tela;
- molde da questão completo (`.area-resolucao`, `.pilula-pausa`, `.painel-questao`);
- exatamente 1 gabarito por questão;
- `aside.resolucao` com `.dados`, `.passos`, `.resposta`, `.atencao` ("Destaque no quadro") e `.erros` em **todas** as 20 questões;
- nenhuma palavra "aula" visível;
- cabeçalho `<!--aula-->` completo e achado no cronograma.

A verificação automática passa nas 8 partes (seção 3).

**O que falta em todos os arquivos (exceto `fundamentos-pism`, onde é parcial):**
1. **Código da questão nas notas.** Nas partes do IF, a nota de cada questão diz "Questão Modelo IF da apostila: lote X, m002, FIS-1318". No PISM I:
   - o código aparece só no comentário do topo (e, em `notacao-*` e `mu-1`, só o `m00x`, sem o FIS-);
   - em `vetores-*`, aparece como "(Banco FIS-1538)" no fim das notas.
2. **Rótulo da questão.** Hoje está "Questão 1 · prática" (grandezas) e "Questão 1 · estilo PISM" (os outros). O padrão é "Questão 1 · Modelo PISM", como o "Modelo IF" do IF (achado sl-13 da auditoria).
3. **Passos da resolução longos.** No PISM I, cada passo tem em média 52 a 76 letras, com título em negrito, e chega a 125. No IF recente, a média é de 33 a 41 letras, sem título, e cada passo cabe numa linha de quadro (regra de 28/10/2026: o ✍ Resolução do sistema mostra um passo por clique). Há 11 passos com mais de 90 letras: fundamentos-pism 3, vetores-2 3, grandezas-2 2, mu-1, notacao-2 e vetores-1 1 cada. O formato com título em negrito é o do `vetores-2.html`, que o `CLAUDE.md` cita como modelo, então não está errado. Para ficar igual ao IF, encurte.
4. **Apostila e "▶ resolvida no vídeo".** A regra de 02/11/2026 diz que toda questão dos slides tem de estar na apostila do curso com a marca "▶ resolvida no vídeo". O registro disso fica **só no sistema** (Banco de questões > Apostilas), e daqui não dá para conferir se a apostila do PISM I · Física já está montada nem quais Modelo entraram nela.
   - Os lotes `notacao`, `vetores` e `movimento-uniforme` têm exatamente 10 Modelo cada, ou seja, as candidatas naturais aos "10 Modelo" do subcapítulo.
   - O lote do AE Portal é de **gêmeas** para o treino do Portal: não pode estar na apostila nem nos slides.
   - Falta conferir no sistema e marcar "▶ resolvida no vídeo" nas questões usadas.
5. **Zona da câmera** (medida no navegador, com cada tela no último clique): quatro telas passam de leve, de 2 a 10 px abaixo de y = 720, à esquerda de x = 620. A moldura da câmera começa em y = 768, então nada fica escondido, mas a regra é de 720.
   - `notacao-1` tela 6 "Multiplicar e dividir": o texto "ajuste a vírgula." vai até y = 729.
   - `vetores-1` tela 9 "Regra do paralelogramo": o rótulo "a" vai até 730.
   - `vetores-1` tela 19 "Resumo": a fórmula da última caixa vai até 722.
   - `vetores-2` tela 3 "Seno e cosseno": "cateto adjacente a θ" vai até 723.
   - As outras partes do PISM I e as duas do IF usadas como comparação (temperatura-calor-1 e lentes-1) não têm nada na zona.
6. **Teoria refeita em 08/11/2026.** Os exemplos dos slides continuam com o mesmo nome e os mesmos números da apostila nova (2 de farinha, caixa-d'água 1200 L, azulejos, fios de cabelo, batimentos, mesa 3,42 × 1,5, Bia 4 e 3, forças de 6 N e 8 N, mala, Lúcia, ciclista 200 + 5t, s = 100 − 4t). Mas entraram blocos novos que os slides não têm (detalhes por arquivo abaixo).
7. **IDs dos arquivos.** Não renomeie nenhum arquivo: o progresso, as partes dadas e os erros apontados guardam o id (`fisica/pism1/mu-1`), segundo o contrato `contratos/aulas-gestao.md`. "Refazer" significa reescrever o conteúdo **no mesmo arquivo**.
8. **Vídeos já gravados.** Antes de mexer, confira no sistema (Estúdio > Gravações, Slides > Dadas nas turmas) se alguma dessas partes já foi gravada. O `mu-1` é o piloto do Estúdio (`roteiros/quarks-estudio.md`).

### 1.1 `grandezas-1.html`: Grandezas e unidades · Parte 1 de 2 · "Medir e converter"

**O que tem.** 18 telas: capa, gancho "2 de farinha", grandeza e medida, SI, prefixos, atenção com os símbolos, como converter, equivalências, unidades compostas (54 km/h), área e volume, exemplos da caixa-d'água e dos azulejos, atenção "m²", 3 questões, resumo e "A seguir".
- `<style>` próprio; o único movimento é o `gira` do emblema da capa.

**O que falta**
- **Questões.** As três (FIS-5028, FIS-5033, FIS-5040) são **gêmeas do Portal do AE**, criadas em 27/10/2026 para o treino e a prática do Portal Quarks.
  - Regra "questões gêmeas nunca entram nos slides": violada.
  - Decisão de 10/11/2026 "as questões do Portal nunca são as da apostila": violada.
  - **Não existe lote Modelo PISM de Grandezas e unidades no PISM I.** Só há esse lote do AE Portal, o `sala-c01` (1 discursiva de conversão, FIS-9940, "exercício em sala") e o lote do IF.
  - Antes de trocar as questões, alguém precisa criar o lote `pism1-fisica-grandezas-e-unidades` (10 Modelo, skill `banco-questoes`) e pô-lo na apostila. Não há questão oficial do PISM I de Grandezas e unidades.
- **Animação de conteúdo:** nenhuma (achado sl-10). Ideias que mostram o conteúdo: a xícara e o quilo de farinha; o quadrado de 1 m sendo preenchido por 100 quadradinhos de 1 dm²; a caixa-d'água enchendo.
- **Teoria nova de 08/11/2026 que não está nos slides:**
  - fenômeno e os ramos da Física;
  - o trabalho do físico (Einstein e o eclipse de Sobral, 1919);
  - o "saiba" "De onde vem o metro" (Sèvres, a luz);
  - a conversão de h-min-s (vôlei: 1 h 25 min 40 s = 5140 s).
- **Rótulo** "Questão N · prática" (sl-13). Os códigos estão só no comentário do topo.

**Recomendação: ajustar forte, no mesmo arquivo.** A estrutura e as telas de conteúdo servem. Faltam a animação, os acréscimos da teoria nova e as **3 questões trocadas**, que dependem do lote Modelo novo.

### 1.2 `grandezas-2.html`: Grandezas e unidades · Parte 2 de 2 · "Análise dimensional"

**O que tem.** 12 telas: maçãs e laranjas, homogeneidade, a notação [ ], exemplos "qual fórmula" e "a constante", atenção "unidade certa", 3 questões, resumo e "A seguir".
- O conteúdo bate com a apostila nova: exemplos "Qual fórmula pode valer", "A unidade da constante" e atenção "Unidade certa não prova a fórmula".

**O que falta**
- **Questões** FIS-5030, FIS-5042 e FIS-5043: **gêmeas do Portal do AE**, o mesmo problema da 1.1.
- **Animação:** nenhuma. Ideia: as unidades que se cancelam (m/s · s → m), a balança que só equilibra dimensões iguais.
- **Capa "A seguir"** com `<br>` no lugar de " · " (achado sl-04).
- Passos longos (2 com mais de 90 letras) e o rótulo "prática".

**Recomendação: ajustar forte**, pelas mesmas razões da 1.1.

### 1.3 `notacao-1.html`: Notação científica e ordem de grandeza · Parte 1 de 2 · "Notação científica"

**O que tem.** 13 telas: contar zeros, potências de 10, notação científica, andando com a vírgula, multiplicar e dividir, exemplo dos fios de cabelo, atenção com a soma, 3 questões, resumo e "A seguir". Não tem `<style>` próprio.

**Questões.** FIS-1527, FIS-1528 e FIS-1532: Modelo PISM do lote de 10 (sem etiqueta de AE). Estão certas como origem.

**O que falta**
- **Animação:** nenhuma (sl-10). A ideia da própria auditoria: a vírgula andando e o expoente contando.
- Código FIS- nas notas (hoje só "m001, m002, m006" no comentário do topo).
- Rótulo "estilo PISM".
- Leve invasão da zona da câmera na tela 6 (y = 729).

**Recomendação: ajustar** (animação, notas, rótulo e um pequeno reposicionamento).

### 1.4 `notacao-2.html`: Notação científica e ordem de grandeza · Parte 2 de 2 · "Ordem de grandeza e algarismos significativos"

**O que tem.** 16 telas: batidas do coração, ordem de grandeza, por que 3,16, exemplos de ordem, régua de comprimentos, exemplo dos batimentos, atenção "não é o expoente", algarismos significativos, como contar, exemplo da mesa, 3 questões, resumo e "A seguir".

**Questões.** FIS-1530, FIS-1531 e FIS-1533: Modelo PISM do lote. Estão certas como origem.

**O que falta**
- **Teoria nova:**
  - regra da **adição e subtração** (vale o número de casas decimais);
  - regra de **arredondamento** (menor que 5 fica; 5 ou mais sobe);
  - exemplo "**Duas cordas emendadas**" (12,35 + 2,4 = 14,75 ≈ 14,8 m);
  - a figura das duas réguas (9,6 cm e 9,65 cm) que abre o bloco na apostila.
- **Animação:** nenhuma. Ideias: a régua com o algarismo duvidoso piscando de leve; a seta que salta para a potência de 10 mais próxima na régua de ordens.
- Código FIS- nas notas, rótulo e 1 passo longo.
- Com os acréscimos, a parte pode passar de 20 minutos. Avalie levar "Algarismos significativos" para uma parte própria, mudando o `cronograma.json`.

**Recomendação: ajustar**, com acréscimo de conteúdo.

### 1.5 `vetores-1.html`: Vetores · Parte 1 de 2 · "Somando vetores"

**O que tem.** 20 telas, 65 KB: a farmácia, escalar e vetorial, o vetor, iguais e oposto, atenção direção e sentido, a caminhada da Bia, regra do polígono, regra do paralelogramo, três casos, exemplos (Bia; 6 N e 8 N), subtração, saiba mais "ângulo qualquer", atenção "módulos", 3 questões, resumo e "A seguir".
- Tem `<style>` próprio com as setas que "se desenham" quando aparecem (`vtTraca`/`vtPonta`): um movimento de uma vez só, não uma figura que se move mostrando o conteúdo.

**Questões.** FIS-1538, FIS-1539 e FIS-1540: Modelo PISM do lote de 10. Estão certas. O código aparece como "(Banco FIS-…)" nas notas.

**O que falta**
- **Teoria nova:** o bloco inteiro "**Subtração de vetores e produto por um número**".
  - Hoje há só uma tela "Subtração" com a fórmula.
  - Faltam: a velocidade na curva (12 m/s leste → 16 m/s norte: Δv = 20 m/s para noroeste), o atalho das pontas, o produto n·v (3v, −0,5v), os versores i e j e o "atenção" "a ordem importa na subtração".
  - Com 20 telas, essa parte já está no limite. A saída mais limpa é levar Subtração e produto para a Parte 2 (junto com Decomposição) ou criar uma parte nova, mudando o `cronograma.json` sem renomear os arquivos que já existem.
- **Animação de conteúdo:** por exemplo, a Bia andando 4 m e 3 m com o deslocamento crescendo, os vetores deslizando ponta com cauda na regra do polígono, a resultante variando entre 2 N e 14 N conforme o ângulo gira.
- Duas invasões leves da zona da câmera: tela 9 (y = 730) e tela 19 (y = 722).
- Rótulo "estilo PISM" e formato do código nas notas.

**Recomendação: ajustar**, com decisão de divisão do conteúdo novo.

### 1.6 `vetores-2.html`: Vetores · Parte 2 de 2 · "Decomposição de vetores"

**O que tem.** 17 telas: mala de rodinhas, seno e cosseno, ângulos notáveis, as componentes, componentes de um vetor, para que serve, exemplos (mala; Lúcia em 2 telas), atenção "o cosseno", "como o PISM cobra", 3 questões, resumo e "A seguir" (→ Questões do PISM).
- É o arquivo que o `CLAUDE.md` cita como modelo de resolução.

**Questões.** FIS-1541, FIS-1542 e FIS-1543: Modelo PISM do lote de 10. Estão certas.

**O que falta**
- Animação de conteúdo. Ideia: a sombra do vetor no eixo x encolhendo quando o ângulo cresce (cosseno), a mala puxada com as componentes acompanhando.
- Invasão leve na tela 3 (y = 723).
- 3 passos com mais de 90 letras, rótulo e código nas notas.
- Se "Subtração e produto" vier para cá (1.5), entram 3 ou 4 telas.

**Recomendação: ajustar leve.**

### 1.7 `fundamentos-pism.html`: Fundamentos · Questões do PISM

**O que tem.** Capa, 2 questões oficiais (uma por tela) e "A seguir".
- PISM I 2017 q11 (FIS-0323, gabarito E), com fonte.
- PISM I 2018 q15 (FIS-0313, gabarito A).
- Resolução completa nas duas.
- São **as únicas oficiais** do capítulo Fundamentos no banco (PISM I de 2016 a 2026), então o bloco está completo.

**O que falta**
- Código nas notas da questão (hoje só no comentário do topo).
- `data-nome` "PISM I 2017": o padrão do IF é "IF 2024 · óculos de lente azul" (prova, ano e assunto curto).
- 3 passos longos (até 122 letras).
- A capa "A seguir" anuncia "Conceitos básicos da cinemática · Parte 1 de 2 · Referencial e deslocamento", e o cronograma dá ['Referencial, repouso e movimento', 'Posição e deslocamento']. Na hora de criar a parte, alinhe o título com o arquivo novo.

**Recomendação: manter** (só os ajustes de nome, notas e passos).

### 1.8 `mu-1.html` (+ `animacoes-mu.js`): Movimento uniforme · Parte 1 de 4 · "A função horária"

**O que tem.** 17 telas: piloto automático (com os carrinhos deslizando), relembrando, o que é MU, a tabela do ciclista, da tabela à regra, de onde vem a fórmula, função horária (cartões das letras), progressivo e retrógrado, exemplo da origem (s = 100 − 4t → 25 s), atenção "v negativa não é freada", exemplo do ciclista (400 m; 80 s), cuidado com as unidades, 2 questões, resumo e "A seguir" (→ Gráficos do MU).
- Usa a animação de JS `mu-pistas`: duas pistas, uma em MU a 20 m/s e outra acelerando; respeita "reduzir movimento" e tem `roda`, `zera` e `inicia`.
- É o arquivo mais próximo do padrão atual. Os números batem com a apostila nova.

**Questões.** FIS-1227 e FIS-1228: Modelo PISM do lote de 10. Estão certas. As oficiais de MU (FIS-0309, FIS-0255 e a discursiva FIS-0245) ficam para o bloco "Questões do PISM" de Cinemática.

**O que falta (teoria nova da 2.2)**
- MU × MRU (a trajetória não precisa ser reta: o ponteiro do relógio);
- a tabela de leitura de funções (s = 10 + 5t, 60 − 8t, −30 + 20t, −8t);
- o "atenção" "Posição negativa e sentido".

O "v negativa não é freada" agora está na 2.1 da apostila: pode ficar, como revisão. Faltam também o código FIS- nas notas e o rótulo "estilo PISM". Só 2 questões (as partes do IF têm 3).

**Recomendação: manter**, com ajuste leve. É o piloto do Estúdio: confira se já há gravação antes de mudar.

---

## 2. Checklist: o "padrão Quarks" para criar uma parte

Este checklist resume o `quarks-aulas/CLAUDE.md`, o motor, o `build.py`, o `scripts/verificar_tudo.py`, o contrato `aulas-gestao.md`, a auditoria de 13/11/2026 e as partes do IF.

### Antes de escrever
- [ ] **Apostila primeiro.** O capítulo da apostila do curso já está pronto e no sistema (`quarks-cerebro/apostilas/pism1/fisica/capNN-*.md`; use o `origin/main`). Os slides saem dele.
- [ ] **Ordem e divisão.** Vêm de `planejamento/cronograma.json` (`pism1/fisica`: capítulo, subcapítulo e `top` de cada parte), que segue `apostilas/ae/pism1/fisica/ordem.md`. Cada parte tem cerca de 20 minutos.
- [ ] **Questões escolhidas** entre as que **estão na apostila** do curso: as 10 Modelo do fim do subcapítulo (lote `pism1-fisica-<sub>` em `apostilas/questoes/modelos/pism1/fisica/`) e as oficiais (`apostilas/questoes/oficiais/pism1/<ano>/`).
  - Nunca use **gêmeas** (só de simulado) nem lotes `ae-portal` (gêmeas do Portal).
  - As oficiais ficam de preferência para o bloco "Questões do PISM" do fim do capítulo.
  - Nenhuma questão se repete entre as partes e o bloco.
  - Depois, marque "▶ resolvida no vídeo" na apostila, no sistema.
- [ ] **Não renomeie** arquivos de partes que já estão no ar (o id é `disciplina/curso/arquivo`).

### Arquivo e cabeçalho
- [ ] Caminho: `aulas/fisica/pism1/<assunto>-<n>.html`. Bloco de questões do capítulo: `<capitulo>-pism.html`.
- [ ] Primeira linha, JSON válido:
  `<!--aula {"disciplina":"fisica","curso":"PISM I","assunto":"<subcapítulo exatamente como o "t" do cronograma>","parte":"Parte k de N","titulo":"<título da parte>","scripts":["animacoes-<assunto>.js"]} -->`
  - Subcapítulo de parte única: `assunto` = capítulo, `titulo` = subcapítulo, `parte` sem "Parte k de N".
  - Bloco de questões: `assunto` = capítulo, `parte` = `titulo` = "Questões do PISM".
  - **Nunca "aula"** nesses campos: a tarja do Estúdio usa os três.
- [ ] Comentário logo abaixo: `<!-- Fonte: apostila PISM I, Física, cap. N (N.M <sub> > <teorias>, exemplos …) e questões: lote X m00k (FIS-nnnn) … -->`.

### Estrutura de uma parte de cerca de 20 minutos (12 a 18 telas no IF)
1. [ ] **Capa**: `<section class="slide capa" data-nome="Capa">` com:
   - `div.estrelas`;
   - `.texto-capa` com `span.selo` "Física · PISM I", `p.aula` "Assunto · Parte k de N", `h1` com o título da parte e `p.sub`;
   - `svg.emblema` com `{{SYM_ROXO}}` e `img.logo-capa` com `{{LOGO_BRANCO}}`.

   O motor reduz sozinho o título se ele descer abaixo de y = 720.
2. [ ] **Gancho** ("Para começar"), do texto de abertura da apostila.
3. [ ] **Conteúdo**: `<section class="slide" data-nome="…">` com `div.conteudo`, `p.olho`, `h2.titulo`, `p.texto`, as caixas (`caixa caixa-fundamental`, `caixa-atencao`, `span.rotulo`), `.letras`, `.tabela` e `.contas .eq` (contas alinhadas no "="). Revele por clique com `data-passo="n"`. **Tudo o que a apostila traz daquele trecho**: definições, deduções, exemplos, atenções, "saiba", unidades e resumo.
4. [ ] **Exemplos**: resolução passo a passo, **um clique por linha** (`.contas .eq[data-passo]`), com dados, raciocínio e resposta.
5. [ ] **Questões** (2 ou 3 por parte): `<section class="slide questao" data-nome="Questão N · assunto curto">` com:
   - `.area-resolucao` vazia (o motor desenha o L em volta da câmera);
   - `span.pilula.pilula-pausa data-em="1:some"` ("Pause o vídeo e tente");
   - `.painel-questao` com `p.olho` "Questão N · Modelo PISM" (ou "PISM I 2019 · Questão 12"), `p.enunciado` e `ol.alternativas` com as letras em `<b>` e `data-em="2:apaga"` / **exatamente um** `data-em="2:certo"`.

   Enunciado igual ao do banco, sem resolução no slide. Letra de pelo menos 22 px (sl-07); com enunciado longo, use primeiro a coluna larga e só depois diminua a letra.
6. [ ] **`<aside class="resolucao">` em toda questão:**
   - `p.dados`;
   - `ol.passos` com **um passo por linha curta de quadro** (no IF, 30 a 50 letras);
   - `p.resposta` com "**Gabarito X.**";
   - `p.atencao` ("Destaque no quadro");
   - `ul.erros` (por que cada alternativa errada está errada).

   Confira as contas uma a uma. O `build.py` conta as linhas `r` (dados + passos + resposta) para o ✍ Resolução do sistema.
7. [ ] **`<aside class="notas">` em toda tela.** O que dizer em cada clique; na questão, "Clique 1 tira o aviso… Clique 2: gabarito X" e "Questão Modelo PISM da apostila: lote …, m00k, FIS-nnnn". Erros e correções da apostila ou dos slides do professor também vão nas notas.
8. [ ] **Resumo** (`data-nome="Resumo"`, `.resumo` em grade) com o "O essencial" da apostila.
9. [ ] **"A seguir"**: a última tela é sempre uma capa com o texto "A seguir" (o Estúdio usa como cena de Encerramento).
   - Formato da faixa: "A seguir · Assunto · Parte k de N", com o `h1` igual ao título da próxima parte.
   - A última parte do capítulo anuncia "Questões do PISM".
   - O bloco do PISM anuncia a primeira parte do capítulo seguinte.

### Bloco "Questões do PISM" (fim de cada capítulo)
- [ ] Só oficiais do capítulo, com a fonte ("PISM I 2018 · Questão 15"), uma por tela, na mesma tela de questão, com resolução completa. Capa "Capítulo · Questões do PISM". Vem depois da última parte do capítulo.

### Texto e visual
- [ ] **Física: densidade de texto média.** Frase curta, palavra-chave em `<b>`, conta e figura no lugar de parágrafo.
- [ ] **Nunca escreva "aula"** em tela visível (a verificação falha). Use o assunto e a divisão. Exceção: dentro do enunciado de uma questão.
- [ ] **Zona da câmera:** nada abaixo de y = 720 à esquerda de x = 620 (a moldura é 480x270 em X = 40, Y = 770). Não há órbitas no fundo dos slides de conteúdo.
- [ ] Cor: roxo do Quarks como base e o verde-azulado da Física (`data-disc="fisica"`: `--d` #0F8B8D) como acento. Bricolage Grotesque nos títulos e Figtree no texto. Nunca azul-marinho.
- [ ] "o Quarks" no masculino (a verificação falha com "a Quarks", "da Quarks", "na Quarks").

### Animações (padrão desde 01/11/2026)
- [ ] Toda parte tem figuras que se movem **mostrando o conteúdo**, nunca enfeite.
- [ ] Só se move a tela aberta (`.slide.ativo`) e só depois que a figura aparece (`.mostra` ou `data-anima-passo`). Texto, caixas, alternativas e a área de resolução ficam parados.
- [ ] Movimentos lentos e pequenos: vibração de 1 a 2 px, voltas de 20 a 30 s, ciclos de 4 a 7 s. Sem piscar e nada na zona da câmera.
- [ ] Nas questões, só o movimento que ajuda a ler a figura.
- [ ] **CSS** no `<style>` da parte, por exemplo `.slide.ativo .mostra .x { animation: … }`. O motor desliga tudo com `prefers-reduced-motion`.
- [ ] **JS** em `aulas/fisica/pism1/animacoes-<assunto>.js`, listado em `"scripts"`, no formato `window.QuarksAnimacoes[nome] = {inicia, roda, zera}` e `data-anima="nome"` / `data-anima-passo="n"` no elemento.
  - O `roda(box, voltando)` confere `matchMedia("(prefers-reduced-motion: reduce)")` e mostra a figura parada.
  - O `zera` para o laço.
  - Registre o `inicia` no `DOMContentLoaded`.
  - Modelos: `pism1/animacoes-mu.js` e `if/animacoes-optica.js` (pontinhos de luz em `path.raio`).
- [ ] Tudo funciona sem internet.
- [ ] **Antes de entregar, grave um vídeo curto com o Playwright** de cada tela animada. Neste ambiente funciona `playwright` do Python com `executable_path="/usr/bin/google-chrome"`, em `saida/...html`, navegando por `window.QuarksSlides.mostra(i, passo)`.

### Build, sistema e verificação
- [ ] `python3 build.py` monta `saida/fisica/pism1/<parte>.html` (offline, com as fontes e o MathJax embutidos) e `<parte>-professor.html`, o roteiro A4 que só sai se houver `.resolucao`.
- [ ] `python3 build.py --sistema ../quarks-gestao/slides` grava `partes/…html`, `.notas.json`, o roteiro, `catalogo.json` e `vendor/`. Faça commit **nos dois repositórios**. A parte entra no sistema quando a gestão é publicada (subir `APP_VERSAO`).
- [ ] `python3 scripts/verificar_tudo.py`, que hoje confere:
  - o `build.py --check` (`saida/` e `../quarks-gestao/slides` iguais ao build);
  - por parte: o cabeçalho completo e válido; disciplina e curso iguais aos da pasta; cor da disciplina no motor; os scripts listados existem; a parte está no cronograma; as `<section>` balanceadas; a 1ª tela é capa com `h1`; a última é capa com "A seguir"; `data-nome` em toda tela; nas questões, `.area-resolucao`, `.pilula-pausa`, `.painel-questao`, as alternativas, exatamente 1 `certo` e `aside.resolucao` com `.dados`, `.passos` e `.resposta`; e nada de "aula" visível fora das questões;
  - o `node --check` no motor, nas animações e nos scripts embutidos;
  - o nome masculino, os marcadores de conflito, as chaves e senhas, e que não há `config.php` nem `*.sqlite`.

  As exceções antigas ficam em `scripts/pendencias_conhecidas.json` (viram aviso); qualquer caso novo falha.
- [ ] **A verificação ainda NÃO confere:** notas em toda tela, `.atencao` e `.erros` na resolução, tamanho dos passos, letra mínima, zona da câmera, animação citada sem registro, se a questão está na apostila e o rótulo da questão. Confira à mão (ou com o Playwright, como na seção 1).
- [ ] **Trava do push** (`scripts/ganchos/pre-push`, desde 13/11/2026): todo push para o `main` roda a verificação e é recusado se ela falhar, se há mudança sem commit ou se o que vai não é o HEAD. O GitHub Actions (`verificar.yml`) roda no `main` e nos PRs, sem a pasta da gestão (essa comparação fica "pulada"). `--no-verify` só com ordem do dono.
- [ ] Trabalhe em branch; o dono decide quando juntar no `main`. Depois, atualize o cérebro (cronograma, pendência 518 e registro).

---

## 3. Build e verificação, rodados em 04/12/2026

- `python3 build.py`: **ok**. Remontou as 128 partes em `saida/` e o `git status` continuou limpo (a saída gravada já era igual).
- `python3 build.py --check`:
  - `saida/` bate com o build;
  - **FALHA** na comparação com `../quarks-gestao/slides`: 206 arquivos diferentes, entre eles as 8 partes do PISM I e o `catalogo.json`.
  - **A causa é o clone local da gestão estar velho** (branch da 24.20, de 03/11/2026, antes do commit A24 de 12/11/2026 que mudou o motor). Ao comparar com a pasta `slides/` do `origin/main` da gestão (extraída numa pasta temporária), deu **"ok: os slides da gestão batem com o build"**. Ou seja: no GitHub, a gestão está em dia com os slides.
- `python3 scripts/verificar_tudo.py`: **falhou 1 verificação**, a mesma do `--check` acima, causada só pelo clone velho da gestão. Todas as outras passaram:
  - `ok` regras das partes (128 partes, **as 8 do PISM I sem nenhum descumprimento**);
  - `ok` node --check em 31 scripts (inclui o `animacoes-mu.js`);
  - `ok` nome masculino, sem conflitos e sem segredos;
  - 4 avisos de pendências conhecidas, nenhuma do PISM I (`eletricidade-questoes-if` e `estatistica-questoes-if` sem "A seguir"; `leis-ponderais` com 2 questões abertas).
  - Efeito colateral: a verificação ligou a trava no clone (`git config core.hooksPath scripts/ganchos`). É configuração local do git, não um arquivo do repositório; a sessão do Claude Code faz o mesmo ao iniciar.
- **Conclusão: os 9 arquivos do PISM I passam no build e na verificação automática.** O que falta neles é o que a verificação não olha: origem das questões (6 gêmeas do Portal), animações, teoria nova de 08/11/2026, código nas notas, rótulo, passos longos e 4 telas que passam um pouco da zona da câmera.

## Ordem sugerida para retomar a Física do PISM I
1. Atualizar os clones (cérebro e gestão) antes de qualquer trabalho.
2. Criar o lote Modelo PISM de Grandezas e unidades (10 questões) e conferir no sistema a apostila PISM I · Física (os 10 Modelo de cada subcapítulo de Fundamentos e MU).
3. Decidir a divisão do conteúdo novo de Vetores (Subtração e produto) e talvez de Algarismos significativos, ajustando o `cronograma.json` sem renomear arquivos.
4. Ajustar as 8 partes: animações, teoria nova, questões, notas com código, rótulo "Modelo PISM", passos curtos e zona da câmera. Rodar `build.py`, `build.py --sistema`, a verificação e o vídeo do Playwright.
5. Seguir para Conceitos básicos (2 partes) e MU partes 2 a 4 já no padrão do IF.
