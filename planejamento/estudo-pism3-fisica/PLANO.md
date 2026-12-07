# Slides de Física do PISM III · estudo antes de criar (07/12/2026)

Estudo pedido pelo dono em 07/12/2026 ("Agora faça a análise de física para o PISM III"), no molde da Matemática e da Química do PISM II. **Aprovado pelo dono em 07/12/2026** ("aprovado, faça tudo e publique ao final"): 56 partes e 12 blocos no `cronograma.json`; arquivos, assunto, parte e h1 em `sequencia.md`. Relatórios nesta pasta:
- `estudo-edital.md`: programa do Módulo III × AE × apostila × cronograma, medida da apostila e lista de partes (`cronograma-proposto.json`);
- `estudo-questoes.md`: as 84 oficiais do Módulo III, blocos e sobras (lista proposta em `planejamento/questoes-pism3-fisica.md`; `questoes-cronograma.json` no formato do campo `questoes`);
- `estudo-slides.md`: padrão da Física do PISM II, o que aproveitar e cerca de 75 animações em 10 arquivos de JS.

## 1. Tamanho
- Teoria vigente: `apostilas/pism3/fisica/cap09` a `cap11`, versão de 23/11/2026 ("apostila só com o edital", regravada e revisada): 106 blocos, 63,6 mil palavras, 121 exemplos, 127 figuras. Todos os 24 descritores do Módulo III têm teoria.
- Cronograma atual: 26 partes, de antes da teoria nova, ordem antiga, sem Kirchhoff e sem Corrente alternada; 59 dos 106 blocos sem parte.
- Proposta: **56 partes** (Eletrostática 16, Eletricidade 17, Magnetismo e eletromagnetismo 13, Física moderna 10), 1 135 palavras e 2,2 exemplos por parte (régua da Física do PISM I). Enxuta: 54. Folgada: 61.
- Blocos "Questões do PISM": **12** (3 por capítulo) com 71 oficiais; 13 sobras para as partes; nenhuma fora.
- Total: 68 arquivos, cerca de 19 h de partes e 4 h de blocos.

## 2. O que a prova cobra (84 oficiais, todas da prova do PISM III, 2016 a 2026)
- Eletrostática 17, Eletricidade 21, Magnetismo e eletromagnetismo 22, Física moderna 24. Mais cobrados: Física quântica (14), Força magnética (11), Relatividade (10), Potência (10).
- Sem oficial: Geradores e receptores e Corrente alternada e transformadores (a corrente alternada e a força entre fios paralelos nunca caíram).
- Nenhuma anulada nem com duplo gabarito. 20 com erro de enunciado, de resposta oficial ou de arredondamento, todas já avisadas no banco (vão com nota). 49 contas conferidas em Python batem.
- As 26 do Módulo II da prova do PISM III já estão nos slides do PISM II e não entram.
- Modelo para as partes: 52 a 130 por subcapítulo; aperto em Leis de Kirchhoff (7), Corrente alternada (3) e Ponte de Wheatstone (5): completar com exercícios em sala e Modelo de outros cursos, com nota.

## 3. Padrão
- O da Física do PISM II: cerca de 17 telas por parte, 74 palavras por tela, 3 a 4 questões por parte com resolução do professor, molde de discursiva, código FIS- nas notas, animação de JS em toda parte.
- Reaproveitar pouco do IF (9º ano): elétrons no fio, carga, medidor e os esquemas de série e paralelo. Do PISM I e II: níveis de Bohr, espectro, prisma, fenda dupla, vetores e movimento circular.
- Novo: linhas de campo, ⊙ e ⊗ em SVG, regra da mão direita (uma mão desenhada e reaproveitada), capacitor, gerador, amperímetro e voltímetro. Circuitos sempre no alto ou à direita (zona da câmera).

## 4. Já corrigido no caminho (07/12/2026, no cérebro, na branch)
- **AE de Física do 3º ano:** 6 unidades apontavam a teoria pela numeração antiga (Capacitores pegava 9.8, que hoje é Instrumentos; Corrente, Potência, Associação, Instrumentos e Geradores trocados). O montador do livro (`montar_ae.py`) parava nessas unidades. Agora as 14 apontam o subcapítulo certo e o livro do 3º ano monta (257 páginas do aluno).
- **AE de Matemática do IF:** as 15 unidades apontavam a teoria antiga, que foi para `apostilas/if/matematica/antigo/` quando a apostila do IF foi refeita (7 capítulos). O montador parava. Agora apontam `antigo/` (o mesmo texto de antes) e o livro monta. Trocar para a teoria nova é decisão do dono (abaixo).

## 5. Falhas que esperam decisão
- AE do 3º ano: Leis de Kirchhoff e Corrente alternada e transformadores continuam "a escrever"; 10 exemplos citados nas Dicas que não existem na apostila vigente.
- `apostilas/pism3/fisica/plano.md` descreve a versão de 12/10 e diz "falta regravar" (já foi); `programas/fisica.md` fala em "Energia e sociedade".
- Banco: as unidades Instrumentos de medida, Kirchhoff e Corrente alternada do AE não batem com o banco (lá são subcapítulos de outras unidades); 85 Modelo do Módulo II estão na pasta `modelos/pism3/fisica`.

## 6. Decisões do dono (recomendação entre parênteses)
1. Número de partes (**56**; enxuta 54, folgada 61).
2. Ordem e capítulos (os da apostila e do AE de 08/11/2026, com Kirchhoff e Corrente alternada como subcapítulos próprios).
3. Excessos da apostila (Wheatstone, capacitor em circuito, Foucault, energia relativística, capacitância de condutor, associação de geradores, origem do magnetismo, relatividade de Galileu, valores eficazes): manter com nota "além do programa".
4. Questões: 12 blocos com 71 oficiais, 13 sobras, nenhuma fora; as com erro vão com a nota do banco.
5. AE de Matemática do IF: continuar com a teoria antiga (`antigo/`) ou passar para a apostila nova do IF.
6. Ordem de criação (Eletrostática primeiro).
