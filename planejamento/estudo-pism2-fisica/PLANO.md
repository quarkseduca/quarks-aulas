# Slides de Física do PISM II · estudo antes de criar (06/12/2026)

Estudo pedido pelo dono em 05/12/2026 ("Faça agora para Física do PISM II"), no molde da Física, da Matemática e da Química do PISM I. **Aprovado pelo dono em 06/12/2026 ("Aprovado, pode seguir com todas as recomendações"):** cronograma refeito com 75 partes e 14 blocos (`planejamento/cronograma.json`, `planejamento/questoes-pism2.md`) e primeira parte criada (`aulas/fisica/pism2/densidade-1.html`, molde). Relatórios completos nesta pasta:
- `estudo-edital.md`: programa do Módulo II (descritores [19] a [60]) × trilha × AE × apostila × cronograma, medida da apostila e lista de partes proposta (sub, t, top);
- `estudo-questoes.md`: as 99 oficiais do Módulo II (73 da prova do PISM II e 26 da prova do PISM III), raio-x da banca, blocos "Questões do PISM", sobras e Modelo por subcapítulo;
- `estudo-slides.md`: padrão da Física do PISM I, o que aproveitar da Física do IF, cerca de 80 animações propostas e checklist.

## Regras já decididas que valem aqui
- Questões dos slides não precisam estar na apostila; gêmeas nunca; sem repetir entre partes e blocos; onde faltar Modelo PISM II, completar com outros modelos, com nota (dono, 05/12/2026). Só ângulos notáveis. Conteúdo completo.

## 1. Tamanho
- Os 42 descritores do Módulo II têm teoria e unidade no AE. A teoria de Fluidos é a do PISM I (`apostilas/pism1/fisica/cap06-hidrostatica-e-hidrodinamica.md`); nenhum slide do PISM I nem do IF cobre Fluidos.
- Apostila (teoria de 08/11/2026 + Fluidos): 76 713 palavras, 146 exemplos, 170 figuras, 154 blocos.
- Cronograma atual: 40 partes, feito com a teoria de 12/10/2026; 53 blocos sem parte (o pior: [26] eco, sonar e batimento, assunto das duas oficiais de ondas da prova do PISM II) e partes de 2 000 a 3 100 palavras (no PISM I, cerca de 1 040).
- Proposta: **75 partes** (Fluidos 9, Temperatura e calor 16, Gases e termodinâmica 9, Ótica 25, Oscilações e ondas 16); versão enxuta de 69.
- Blocos "Questões do PISM": **14**, com 84 oficiais (Fluidos 3, Temperatura e calor 3, Gases e termodinâmica 2, Ótica 3, Oscilações e ondas 3); 13 sobram para as partes e 2 ficam fora.
- Tempo: cerca de 25 h de partes e 6 a 7 h de blocos (a Teia 2027 tem 26 segundas).
- Modelo PISM II sem gêmeas: de 36 a 160 por subcapítulo; aperto em Flutuação, Pressão atmosférica, Manômetros e Instrumentos ópticos.

## 2. O que a prova cobra
- Prova do PISM II, por capítulo: Fluidos 22, Temperatura e calor 19, Ótica 16, Gases e termodinâmica 14, Oscilações e ondas 2. **Oscilações e ondas cai na prova do PISM III** (24 das 26 de lá).
- Mais cobrados: Termodinâmica (10), Empuxo/Flutuação (9), Acústica (9), Ondas (9), MHS (8), Refração (7). Nenhuma oficial em Princípios da ótica, Cor e Lentes.
- Estilo: contexto do dia a dia, contas de uma ou duas etapas com conversão de unidades, g = 10, π = 3 ou 3,14, ângulos notáveis; 2 discursivas por ano.
- Com problema: FIS-0466 anulada (a conta confirma); FIS-0321 (oficial 2 cm, conta certa 1,5 cm); FIS-0502 (fórmula sem 2π, duas respostas aceitas); FIS-0399 (duas respostas); FIS-0429 fora do Módulo II.

## 3. Padrão
- Física do PISM I: 12 a 20 telas, ~65 palavras por tela, 2 a 4 questões por parte com resolução do professor (passos curtos), molde de discursiva, "Fonte" completo, animações em `animacoes-*.js`.
- Física do IF: nenhuma parte serve inteira (nível mais simples, θ para temperatura, sem discursivas); cerca de 20 animações e desenhos aproveitáveis com nome novo.

## 4. Já corrigido no caminho (06/12/2026)
- Banco ("Pode corrigir"): fonte dos 80 Modelo do portal (FIS-12135 a 12214) para "Modelo PISM II"; subtópicos Pressão atmosférica, Manômetros e barômetros, Peso aparente e Transmissão da pressão de volta à lista, com 28 questões religadas.
- Cérebro: teoria de 7 unidades do AE renumerada; endereço da teoria de Fluidos no `ordem.md` do AE e nos `plano.md` do PISM I e II.
- Slides: dois "A seguir" da Física do PISM I (`fundamentos-pism`, `cinematica-pism-3`) e os títulos de `circuitos-2` e `consumo-energia-1` (IF) iguais à capa.
- Instrumentos ópticos: feito em 06/12 (banco com 20 questões no subcapítulo próprio; trilha rev 19 com `pism2-fis-15` Instrumentos e o novo `pism2-fis-26` Visão humana, na branch da gestão; Portal dividido no cérebro, regravar na publicação).
- Falta: falhas de texto do AE ("Dicas da teoria" com nomes de 12/10) e do raio-x do PISM II, que serão acertadas junto com o cronograma.

## 5. Decisões do dono (todas aprovadas como recomendado, 06/12/2026)
1. Número de partes: **75** (recomendado) ou 69 na versão enxuta.
2. Nomes e ordem: os da apostila de 08/11 e do banco (Refração, Lentes, Cor depois de Refração, Instrumentos ópticos como subcapítulo próprio, Bernoulli em Hidrodinâmica); capítulo continua "Ótica" no cronograma (recomendado).
3. Blocos sem descritor (Bernoulli, Mayer, entropia) e conteúdo mais fundo que o programa: manter, com nota ao professor (recomendado).
4. Questões: usar as 26 da prova do PISM III nos blocos; 14 blocos; FIS-0321 com a conta certa e nota; FIS-0466 e FIS-0429 fora; FIS-0399 com duplo gabarito; FIS-0502 como sobra com nota (recomendado).
5. Instrumentos ópticos: mudar trilha e banco juntos (questões para o subcapítulo próprio), na próxima publicação da gestão (recomendado).
6. Ordem de criação: Fluidos primeiro, com Densidade e pressão · Parte 1 como molde (recomendado).
