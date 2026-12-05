# Slides de Física do PISM I · estudo antes de criar (04/12/2026)

Estudo pedido pelo dono em 04/12/2026: "check-up em todo o edital, questões antigas para ter uma noção de como os slides devem ser construídos… não inicie a criação dos slides". Nada foi criado nem mudado no cronograma. Relatórios completos nesta pasta:
- `estudo-edital.md`: edital × AE × apostila × cronograma e a lista de partes proposta;
- `estudo-questoes.md`: as 77 oficiais, raio-x da banca, blocos "Questões do PISM", problemas de código;
- `estudo-slides.md`: os 9 arquivos já feitos e o checklist do padrão atual.

## 1. Tamanho do trabalho
- **Edital do Módulo I (PISM1-F1 a F18):** todos os itens têm teoria na apostila (refeita em 08/11/2026) e unidade no AE. Hidrostática é do PISM II e fica fora.
- **Partes:** o cronograma tem 43, mas foi feito antes da teoria nova. Medindo a apostila (cerca de 1 000 a 1 350 palavras e até 3 exemplos por parte de 20 min), dá **58 partes**. Já existem 7 partes e 1 bloco.
  - Cap. 1 Fundamentos: 6 partes, já feitas.
  - Cap. 2 Cinemática: 21.
  - Cap. 3 Dinâmica: 13.
  - Cap. 4 Energia e quantidade de movimento: 12.
  - Cap. 5 Estática: 6.
- **Blocos "Questões do PISM":** 11 arquivos (Fundamentos 1, já pronto; Cinemática 3; Dinâmica 2; Energia 4; Estática 1), de 5 a 6 questões cada. Eles levam 54 oficiais; as outras 16 ficam para as partes.
- **Tempo de vídeo:** cerca de 19 h de partes e de 4 a 6 h de blocos.

## 2. O que a prova cobra (77 oficiais, 2016 a 2026, 7 por ano: 5 objetivas e 2 discursivas)
- **Peso:**
  - Energia e momento: 30 questões, com 13 das 22 discursivas.
  - Cinemática: 28.
  - Dinâmica: 14.
  - Estática: 3, uma por ano desde 2023.
  - Fundamentos: 2.
- **Mais cobrados:** Energia mecânica (9), Impulso (9), Lançamentos (7), Leis de Newton (7), Trabalho e potência (7) e MUV (6).
- **Estilo:**
  - 75% com contexto do dia a dia (Juiz de Fora, esporte, viagem).
  - g = 10 sempre; só ângulos notáveis, às vezes aproximados (sen 45° = 0,7; sen 60° = 0,87); nenhum π.
  - Conversão de unidades em quase toda conta.
  - Gráfico ou figura em 30 das 77.
  - Afirmativas I/II/III são raras.
  - Discursivas com 2 ou 3 itens, quase sempre juntando dois assuntos.
- **O que isso pede dos slides:**
  - exemplos de 2 etapas em Energia e momento (queda por energia, depois impulso);
  - leitura de gráfico em todo o MU e o MUV;
  - a conversão como linha explícita em cada exemplo;
  - velocidade relativa e travessia do rio;
  - frenagem com tempo de reação;
  - força centrípeta como resultante, com diagrama;
  - diagrama de forças e justificativa escrita;
  - torque e roldanas;
  - a "frase-armadilha" de cada parte, testada numa questão de conceito.

## 3. Padrão de cada parte (o mesmo dos slides do IF)
- **Telas:** capa "Subcapítulo · Parte k de n"; de 12 a 18 telas de conteúdo completo da apostila, com densidade média de texto.
- **Figuras:** em SVG, com animação que mostra o conteúdo (o carrinho que anda, o vetor que gira, a bola em parábola, a mola que oscila).
- **Exemplos:** resolvidos um clique por linha.
- **Questões:** de 2 a 4 Modelo PISM I da apostila, ou oficiais que sobraram dos blocos, sempre com o código FIS- na nota.
  - Rótulo "Questão N · Modelo PISM".
  - Resolução do professor com passos curtos de quadro (cerca de 35 letras).
- **Fechamento:** resumo e "A seguir".
- **Conferência:** `build.py`, `build.py --sistema`, `scripts/verificar_tudo.py`, Playwright (zona da câmera) e vídeo das animações.

## 4. O que precisa ser resolvido antes de criar
1. **4 oficiais com código apagado do banco** na limpeza de 19/10/2026: FIS-0342, 0311, 0291 e 0275. No banco ficaram as cópias antigas FIS-0200, 0211, 0190 e 0199, com fonte "PISM". Corrigir é gravação no sistema e precisa de ordem do dono.
2. **Apostila de Física do PISM I no sistema:** confirmar se existe e se está publicada com os 10 Modelo de cada subcapítulo. O cérebro não registra a definição e não há rota de leitura.
3. **Grandezas e unidades:** as questões de `grandezas-1/2` vêm do lote do Portal do AE, que no banco tem fonte "Modelo PISM I" mas cujo cabeçalho diz "gêmeas". Falta definir se valem como Modelo ou se é preciso criar um lote Modelo de 10.
4. **Questões com problema:**
   - FIS-0269 (anulada, 2022) fica fora;
   - FIS-0242 (2026, duas alternativas corretas) fica com duplo gabarito (decisão de 05/12/2026);
   - FIS-0267 (2022, 40 km/h no texto e 36 km/h no gráfico) e FIS-0249 (2025, despreza o peso sem avisar) esperam o dono.
5. **Momento angular** (FIS-0443 e 0356, do PISM II): não está na teoria e fica fora, salvo decisão em contrário.
6. **Os 8 arquivos já feitos:**
   - `fundamentos-pism` e `mu-1`: manter.
   - `notacao-1/2` e `vetores-1/2`: ajustar (animações, código nas notas, passos curtos, teoria nova de 08/11 e 4 telas encostando na câmera).
   - `grandezas-1/2`: ajustar e trocar as questões se o ponto 3 pedir.
   - Não renomear arquivos (o sistema guarda o progresso pelo nome).
7. **Cronograma:** passar de 43 para 58 partes, com blocos divididos ("Questões do PISM · Parte 1 de 3").

## 5. Ordem de trabalho proposta
1. Decisões do dono (seção 4).
2. Atualizar o `cronograma.json` (58 partes e 11 blocos) e o `planejamento/questoes-pism1.md` (blocos e sobras).
3. Ajustar os 8 arquivos de Fundamentos e MU 1.
4. Criar capítulo por capítulo, na ordem do AE: Cinemática, Dinâmica, Energia, Estática. Cada capítulo fecha com os seus blocos, e cada lote é conferido (códigos, build, câmera) antes do próximo.

## 6. Decisões do dono (05/12/2026)
- 58 partes; blocos divididos ("Questões do PISM · Parte 1 de 3").
- Grandezas: as questões do lote do Portal do AE valem como Modelo.
- FIS-0269 (anulada) sai; FIS-0242 fica com duplo gabarito explicado na resolução; FIS-0267 fica com nota (erro leve); FIS-0249 sai (erro grave) e entra outra de Impulso (sobras FIS-0315 e FIS-0308, ou Modelo da apostila); FIS-0443 e FIS-0356 (momento angular) fora.
- FIS-0291, FIS-0342, FIS-0311 e FIS-0275 restauradas no banco (05/12/2026). As cópias antigas FIS-0190, 0200, 0211 e 0199 ficam (estão em listas); slides e apostila usam só os códigos PISM I.
