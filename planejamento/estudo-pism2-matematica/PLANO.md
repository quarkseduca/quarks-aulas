# Slides de Matemática do PISM II · estudo antes de criar (06/12/2026)

Estudo pedido pelo dono em 06/12/2026 ("Faça a análise agora da matemática do PISM II"), no molde da Física do PISM II e da Matemática do PISM I. **Aprovado pelo dono em 06/12/2026** ("aprovado, mas geometria de posição deve ser o primeiro conteúdo de geometria espacial. pode corrigir o que precisa"): cronograma refeito com 40 partes e 11 blocos, Geometria de posição como primeiro subcapítulo da Geometria espacial (apostila e AE na mesma ordem), blocos e sobras em `planejamento/questoes-pism2-matematica.md`. Relatórios completos nesta pasta:
- `estudo-edital.md`: programa do Módulo II × trilha × AE × apostila × cronograma, medida da apostila e lista de partes proposta (sub, t, top);
- `estudo-questoes.md`: as 78 oficiais do Módulo II, raio-x da banca, blocos "Questões do PISM", sobras e Modelo por subcapítulo;
- `estudo-slides.md`: padrão da Matemática do PISM I, o que aproveitar do IF e do PISM I, cerca de 70 animações propostas e checklist.

## Regras já decididas que valem aqui
- Questões dos slides não precisam estar na apostila; gêmeas nunca; sem repetir entre partes e blocos; onde faltar Modelo PISM II, completar com outros modelos (portal, exercícios em sala, Modelo IF), com nota (dono, 05/12/2026). Conteúdo completo da apostila (nos estudos anteriores o dono manteve os excessos, com nota).

## 1. Tamanho
- Apostila do curso (teoria de 08/11/2026): cerca de 43 mil palavras, 109 exemplos, 77 figuras e 82 blocos. Todos os descritores do Módulo II têm teoria, menos o de áreas de figuras planas (descritor .09), que só existe na apostila do PISM I.
- Cronograma atual: **27 partes**, feito antes da teoria nova; 39 dos 82 blocos sem parte, 12 tópicos com nome que não existe mais e o Ciclo trigonométrico inteiro numa parte só.
- Proposta: **40 partes** (Números e álgebra 12, Trigonometria 10, Geometria espacial 13, Estatística 5), com cerca de 1 070 palavras e 2,7 exemplos por parte, a mesma régua do PISM I (1 195 e 2,6). Versão enxuta: 36.
- Blocos "Questões do PISM": **11**, com 64 oficiais (Números e álgebra 3, Trigonometria 2, Geometria espacial 4, Estatística 2); 11 sobram para as partes e 3 ficam fora.
- Tempo: cerca de 13 h de partes e 4 h de blocos.

## 2. O que a prova cobra (78 oficiais)
- 76 da prova do PISM II (7 por ano: 5 objetivas e 2 discursivas) e 2 do Módulo II na prova do PISM I (MAT-0060, MAT-0045). A prova do PISM III não traz nada do Módulo II de Matemática.
- Por capítulo: Geometria espacial 25, Números e álgebra 21, Trigonometria 17, Estatística 15. Mais cobrados: Média, moda e mediana (12, todo ano), PG (10), Identidades e equações (9), PA (8).
- **Sem oficial própria:** Juros simples, Ciclo trigonométrico e Medidas de dispersão.
- Com problema: MAT-0174 anulada (a conta confirma); MAT-0098 e MAT-0176 com duas respostas; MAT-0204 com o quadro errado na prova (nota já no banco); MAT-0231 com índice errado na resposta oficial. Fora da apostila: MAT-0251 (arco duplo) e o item c da MAT-0247 (seno da soma). As outras 38 contas conferidas em Python batem.

## 3. Padrão
- O da Matemática do PISM I: cerca de 18 telas por parte, 47 palavras por tela, 3 questões por parte com resolução do professor (passos de ~21 letras), molde de discursiva, código MAT- nas notas, animação de JS em toda parte.
- Reaproveitar: desenhador de gráficos do PISM I (precisa marcar π no eixo x), projeção do movimento circular da Física do PISM II (seno a partir do ciclo), giro 3D da Química do IF (sólidos), partes do IF de unidades, juros, estatística e planificação. Nenhuma parte de Matemática tem sólido girando hoje.
- Cerca de 70 animações em 9 arquivos de JS. Cuidado com a zona da câmera (ciclo e gráfico lado a lado), arestas escondidas no 3D e fórmulas longas (soma da PG, variância).

## 4. Já corrigido no caminho (06/12/2026)
- **Matemática do PISM I, zona da câmera:** 15 telas com caixa ou figura entrando na zona da câmera (as piores: `conceito-funcao-2` t5, até y = 783; `poligonos` t2, até 766; `conceito-funcao-1` t3, até 750) e a linha que começava com vírgula na `conceito-funcao-2` t5. Agora o `zona.py` só acusa os falsos alarmes conhecidos. Está na branch; vai ao ar na próxima publicação da gestão.

## 5. Falhas que esperam o "pode corrigir" (banco e cérebro)
- Banco: MAT-17479 a 17502 com a fonte "Modelo PISM" (certo: "Modelo PISM II"); MAT-0131 para Ciclo trigonométrico; MAT-12002 e 12007 (probabilidade) fora do lote de Modelo PISM II.
- Cérebro: "Dicas da teoria" de 11 das 19 unidades do AE com nomes de blocos que não existem mais (e 3 citando exemplos inexistentes); ordem da Geometria espacial no `ordem.md` do AE; `plano.md` da apostila prometendo uma "4.7 Áreas" que não existe; trilha `pism2-mat-10` apontando para Áreas; `portal/QUESTOES-PROBLEMA.md` dizendo que falta regravar a MAT-0204 (já regravada).

## 6. Decisões do dono (recomendação entre parênteses)
1. Número de partes (**40**; enxuta 36).
2. Ordem e nomes (os da apostila de 08/11: Geometria de posição depois de Esfera, Lei dos cossenos antes da Lei dos senos, Volume da esfera antes da Área; 4 capítulos do AE).
3. Áreas de figuras planas (sem parte nova: os slides de Áreas do PISM I já cobrem; as 140 Modelo de Áreas ficam fora).
4. Excessos da apostila (tangente, interpolação, Cavalieri, Euler, taxas variáveis): manter, com nota "além do programa".
5. Questões: 11 blocos; MAT-0251 e MAT-0247 fora; MAT-0174 fora; MAT-0098 e MAT-0176 com duplo gabarito explicado; MAT-0204 como sobra com nota; MAT-0192 no bloco com nota.
6. Corrigir as falhas do item 5 (banco e cérebro) antes de criar as partes.
7. Ordem de criação (Números e álgebra primeiro, com Sistemas de medidas · Parte 1 como molde).
