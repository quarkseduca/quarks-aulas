# Química do PISM III · estudo do edital, da apostila e das partes (08/12/2026)

- **Data:** 08/12/2026. Estudo só de leitura: nenhuma parte criada, `cronograma.json` sem mudança, nada gravado no sistema. Pedido do dono: "Faça agora a Química do PISM III" (seguir direto com as recomendações, como na Matemática do PISM III).
- **Fontes lidas:** `apostilas/programas/quimica-pism.txt` (Módulo III, págs. 69 a 72 do PDF da COPESE); `apostilas/ae/pism3/quimica/ordem.md` e a linha `Teoria:` das 18 unidades; `apostilas/pism3/quimica/plano.md`, `cap02`, `cap04`, `cap08` a `cap13` e os 15 `novo-v-*.md`; `quarks-aulas/planejamento/cronograma.json` (`pism3/quimica`); os slides da Química do PISM I e II (`aulas/quimica/pism1`, `aulas/quimica/pism2`) e da Física do PISM III (`aulas/fisica/pism3`).
- **Medida:** `/tmp/claude-0/s/833791140277/scratchpad/qui3/medir.py` (palavras de cada lição `Teoria:`, caixas `::: exemplo`, linhas `[IMAGEM:`); proposta e conferência de cobertura em `/tmp/claude-0/s/833791140277/scratchpad/qui3/propor.py` (cada uma das 119 lições em exatamente uma parte; conferido).

## Resumo em 10 linhas
1. **Teoria vigente:** os `cap*.md` (teoria refeita do livro de base em 09/11/2026, com Metalurgia 10.4, Reações orgânicas no cotidiano 11.7 e Descarte e reciclagem 13.2 acrescentados em 23/11/2026). Os `novo-v-*.md` são rascunhos da mesma teoria (88% a 98% dos parágrafos iguais, sem as correções do Portal e sem 10.4, 11.7 e 13.2): **não são fonte**. `portal/` também não.
2. **Tamanho:** 21 subcapítulos, 119 lições, cerca de 59,3 mil palavras, 95 exemplos e 96 figuras. É a maior apostila de Química (PISM II: 54 mil).
3. **Programa:** todos os descritores do Módulo III têm teoria; **nenhuma lacuna**. Agrotóxicos (descritor "estrutura de medicamentos, alimentos, agrotóxicos") só aparecem de passagem em 11.3 e 11.10.
4. **AE:** 18 unidades em 4 volumes; **não puxa 10.4 Metalurgia, 11.7 Reações orgânicas no cotidiano nem 13.2 Descarte e reciclagem**, que estão no edital (produção e proteção de metais; bafômetro, sabões, cis/trans, biodiesel; pilhas e reciclagem). Nos slides entram como subcapítulos próprios.
5. **Ordem:** a do AE (volumes) com dois ajustes pedidos pelo próprio texto da apostila: **Teorias ácido-base antes de Constante de equilíbrio** (9.1 diz "a seta dupla, que você conheceu em **Teorias ácido-base**") e **Isomeria antes de Propriedades dos compostos orgânicos** (11.9 diz "uma diferença que você viu em **Isomeria**"); a orgânica fica na ordem da apostila (11.3, 11.4, 11.5, 11.6, 11.7, 11.9, 11.10).
6. **Cronograma atual:** 27 partes, de antes da teoria nova; 19 dos 62 tópicos com nome que não existe mais; **76 das 119 lições sem parte**; Metalurgia, cotidiano e descarte espalhados em outras partes.
7. **Proposta: 55 partes** em 4 capítulos (Cinética e equilíbrio 16, Eletroquímica 9, Química orgânica 21, Átomo, radioatividade e ambiente 9), com média de 1 077 palavras e 1,7 exemplo por parte (a apostila tem menos exemplos que a do PISM II; a régua de palavras é a mesma, 1 060).
8. **Versão enxuta: 52** (juntar Constante de equilíbrio 1 e 2; Propriedades 3 e 4; Bioquímica 3 e 4). **Folgada: 58** (dividir Metalurgia 1, pH e pOH 3 e Bioquímica 2, as três acima de 1 400 palavras).
9. **Repetição com os slides do PISM I e II:** Modelo de Bohr (PISM I `modelo-bohr-1/2` já tem postulados, níveis, espectros, energia do salto e teste de chama), agentes oxidante e redutor (PISM II `oxirreducao-e-nox-2`, lá como "além do programa") e química ambiental (chuva ácida no PISM I; CFC e ozônio no PISM II). Recomendação: **refazer no PISM III, que é o módulo do edital**, aproveitando telas e animações, e aprofundar (ondas e espectro eletromagnético, ΔE em eV; balanceamento por oxirredução; aquecimento global, pH da chuva e reações do ozônio).
10. **Falhas fora dos slides** (só listadas, seção 6): AE sem 10.4, 11.7 e 13.2; ordem do AE contra o texto da apostila em dois pontos; `plano.md` com os itens em aberto já resolvidos e sem a versão de 23/11/2026 descrita.

## 1. Programa × AE × apostila × cronograma atual
| Descritor (Módulo III) | Apostila (teoria vigente) | Unidade do AE | Cronograma atual |
|---|---|---|---|
| Modelo atômico de Bohr | 2.1 Modelos atômicos (6 lições: ondas, espectro, emissão e absorção, Bohr, saltos, teste de chama) | modelos-atomicos | 2 partes |
| Reações nucleares: isótopos, estabilidade, reações nucleares, importância | 12.1 Radioatividade (13 lições) | radioatividade | 2 partes |
| Polímeros naturais e artificiais | 11.6 Polímeros; 11.10 Bioquímica | polimeros; bioquimica | 1 + 1 parte |
| Ácidos e bases de Brönsted-Lowry (orgânicos e inorgânicos) | 4.6 Teorias ácido-base; 11.9 (Acidez, Basicidade das aminas) | teorias-acido-base | 2 partes |
| Interações intermoleculares × solubilidade, PF e PE dos orgânicos | 11.9 Propriedades dos compostos orgânicos | propriedades-dos-compostos-organicos | 1 parte |
| Isomeria (medicamentos e biomoléculas) | 11.4 Isomeria (8 lições) | isomeria | 1 parte |
| Pilhas: funcionamento, semirreações, potenciais, espontaneidade, pilhas do cotidiano | 10.2 Pilhas | pilhas | 2 partes |
| Eletrólise: montagem, funcionamento; galvanização com eletrodo ativo | 10.3 Eletrólise | eletrolise | 1 parte |
| Equacionar e balancear oxirredução; agentes | 10.1 Oxirredução | oxirreducao | 1 parte (com Siderurgia) |
| Rapidez média; teoria das colisões; fatores (temperatura, concentração, superfície); catalisadores | 8.1 e 8.2 | velocidade-das-reacoes; fatores-da-velocidade | 2 + 2 partes |
| Equilíbrio; Le Chatelier; ionização e K; Ka, Kb e força; fatores; pH e pOH | 9.1, 9.2, 9.3 | constante-de-equilibrio; le-chatelier; ph-e-poh | 1 + 1 + 2 partes |
| Reações orgânicas (halogenação, hidrogenação, hidratação, alquilação, nitração, sulfonação, oxidação de álcoois, esterificação, salificação, hidrólise, transesterificação), sem mecanismos | 11.5 Reações orgânicas (9 lições) | reacoes-organicas | 2 partes |
| Aquecimento global, chuva ácida, camada de ozônio | 13.1 Química ambiental | quimica-ambiental | 2 partes (com lixo) |
| Estrutura de medicamentos, alimentos, agrotóxicos e polímeros | 11.3 Funções mistas; 11.10; 11.6 | funcoes-organicas | 1 parte |
| Descarte de pilhas e baterias; reciclagem do lixo | **13.2 Descarte e reciclagem** | **nenhuma** | meia parte |
| Metais: alumínio, ferro, cobre, aço; metal de sacrifício e eletrodeposição | **10.4 Metalurgia** | **nenhuma** | espalhado (oxirredução, pilhas, eletrólise) |
| Bafômetro; sabões e detergentes; cis e trans; biodiesel | **11.7 Reações orgânicas no cotidiano**; 11.4 (Gorduras trans); 11.10 (cis, trans e ômega) | **nenhuma** | espalhado em Reações orgânicas |

## 2. Medida da apostila vigente
| Subcapítulo | Lições | Palavras | Exemplos | Figuras |
|---|---|---|---|---|
| 2.1 Modelos atômicos | 6 | 3499 | 5 | 7 |
| 4.6 Teorias ácido-base | 5 | 2639 | 5 | 4 |
| 8.1 Velocidade das reações | 6 | 2963 | 5 | 3 |
| 8.2 Fatores que alteram a velocidade | 6 | 2921 | 6 | 5 |
| 9.1 Constante de equilíbrio | 5 | 2808 | 5 | 3 |
| 9.2 Princípio de Le Chatelier | 5 | 2329 | 4 | 2 |
| 9.3 pH e pOH | 6 | 3610 | 6 | 4 |
| 10.1 Oxirredução | 3 | 1799 | 5 | 0 |
| 10.2 Pilhas | 5 | 3356 | 4 | 4 |
| 10.3 Eletrólise | 6 | 2608 | 4 | 4 |
| 10.4 Metalurgia | 5 | 2700 | 2 | 5 |
| 11.3 Funções orgânicas | 1 | 501 | 2 | 1 |
| 11.4 Isomeria | 8 | 3932 | 5 | 11 |
| 11.5 Reações orgânicas | 9 | 3714 | 9 | 8 |
| 11.6 Polímeros | 6 | 3684 | 6 | 5 |
| 11.7 Reações orgânicas no cotidiano | 4 | 1669 | 3 | 4 |
| 11.9 Propriedades dos compostos orgânicos | 6 | 3867 | 5 | 9 |
| 11.10 Bioquímica | 9 | 4054 | 5 | 8 |
| 12.1 Radioatividade | 13 | 4732 | 6 | 7 |
| 13.1 Química ambiental | 3 | 1199 | 2 | 2 |
| 13.2 Descarte e reciclagem | 2 | 672 | 1 | 0 |
| **Total** | **119** | **59 256** | **95** | **96** |

As palavras contam o texto inteiro de cada lição (com a resolução dos exemplos), como nos estudos anteriores.

## 3. Proposta: 55 partes em 4 capítulos
Ordem: volumes do AE; dentro de Cinética e equilíbrio, Teorias ácido-base antes de Constante de equilíbrio; orgânica na ordem da apostila (Isomeria antes de Propriedades); Metalurgia, Reações orgânicas no cotidiano e Descarte e reciclagem como subcapítulos próprios. Subcapítulo de uma parte só (Funções orgânicas, Química ambiental, Descarte e reciclagem) leva o nome do capítulo na capa e o do subcapítulo no h1. JSON pronto em `cronograma-proposto.json`.

**Cinética e equilíbrio**

| # | sub | parte | lições (tópicos) | palavras | exemplos | figuras |
|---|---|---|---|---|---|---|
| 1 | velocidade-das-reacoes (8.1) | 1 de 3 | Reações rápidas e lentas / Velocidade média | 783 | 1 | 1 |
| 2 | velocidade-das-reacoes (8.1) | 2 de 3 | Velocidade e coeficientes / Lei da velocidade | 967 | 3 | 0 |
| 3 | velocidade-das-reacoes (8.1) | 3 de 3 | Teoria das colisões / Energia de ativação e complexo ativado | 1213 | 1 | 2 |
| 4 | fatores-da-velocidade (8.2) | 1 de 3 | Temperatura / Luz e eletricidade | 736 | 2 | 1 |
| 5 | fatores-da-velocidade (8.2) | 2 de 3 | Concentração / Superfície de contato | 859 | 2 | 1 |
| 6 | fatores-da-velocidade (8.2) | 3 de 3 | Catalisadores / Enzimas e conversor catalítico | 1326 | 2 | 3 |
| 7 | teorias-acido-base (4.6) | 1 de 2 | Ácido e base de Brönsted-Lowry / Pares conjugados / Espécies anfóteras | 1445 | 3 | 3 |
| 8 | teorias-acido-base (4.6) | 2 de 2 | Força de ácidos e bases conjugados / Ácidos e bases orgânicos | 1194 | 2 | 1 |
| 9 | constante-de-equilibrio (9.1) | 1 de 3 | Reações reversíveis e o estado de equilíbrio | 785 | 0 | 2 |
| 10 | constante-de-equilibrio (9.1) | 2 de 3 | A constante Kc / Sólidos e líquidos no Kc | 892 | 1 | 0 |
| 11 | constante-de-equilibrio (9.1) | 3 de 3 | A tabela de equilíbrio e o grau de equilíbrio / O que o valor de K diz | 1131 | 4 | 1 |
| 12 | le-chatelier (9.2) | 1 de 2 | O princípio e o efeito da concentração / Sólidos, líquidos e sistemas abertos / Efeito da pressão | 1254 | 2 | 1 |
| 13 | le-chatelier (9.2) | 2 de 2 | Efeito da temperatura / O catalisador e a síntese da amônia | 1075 | 2 | 1 |
| 14 | ph-e-poh (9.3) | 1 de 3 | Ionização e as constantes Ka e Kb / Força e grau de ionização | 1047 | 2 | 0 |
| 15 | ph-e-poh (9.3) | 2 de 3 | Diluição e efeito do íon comum / Produto iônico da água | 1110 | 2 | 2 |
| 16 | ph-e-poh (9.3) | 3 de 3 | Cálculo de pH e pOH / Indicadores e a medida do pH | 1453 | 2 | 2 |

**Eletroquímica**

| # | sub | parte | lições (tópicos) | palavras | exemplos | figuras |
|---|---|---|---|---|---|---|
| 17 | oxirreducao (10.1) | 1 de 2 | Agente oxidante e agente redutor / Balanceamento por oxirredução | 1142 | 2 | 0 |
| 18 | oxirreducao (10.1) | 2 de 2 | Casos especiais de balanceamento | 657 | 3 | 0 |
| 19 | pilhas (10.2) | 1 de 3 | Pilha de Daniell / Potencial padrão de redução | 1334 | 0 | 2 |
| 20 | pilhas (10.2) | 2 de 3 | Diferença de potencial da pilha / Espontaneidade das reações de oxirredução | 1016 | 3 | 1 |
| 21 | pilhas (10.2) | 3 de 3 | Pilhas e baterias do cotidiano | 1006 | 1 | 1 |
| 22 | eletrolise (10.3) | 1 de 2 | O que é eletrólise / Eletrólise ígnea / Eletrólise aquosa e prioridade de descarga | 1251 | 1 | 2 |
| 23 | eletrolise (10.3) | 2 de 2 | O que acontece com a solução / Cloro e soda: a eletrólise da salmoura / Eletrodos ativos e galvanoplastia | 1357 | 3 | 2 |
| 24 | metalurgia (10.4) | 1 de 2 | Siderurgia: ferro e aço / Corrosão e proteção | 1542 | 1 | 3 |
| 25 | metalurgia (10.4) | 2 de 2 | O alumínio: da bauxita ao metal / Alumínio: propriedades, usos e reciclagem / Purificação do cobre | 1158 | 1 | 2 |

**Química orgânica**

| # | sub | parte | lições (tópicos) | palavras | exemplos | figuras |
|---|---|---|---|---|---|---|
| 26 | funcoes-organicas (11.3) | 1 de 1 | Funções mistas | 501 | 2 | 1 |
| 27 | isomeria (11.4) | 1 de 4 | Isômeros / Isomeria plana | 765 | 0 | 2 |
| 28 | isomeria (11.4) | 2 de 4 | Isomeria de função e tautomeria / Isomeria geométrica | 1068 | 3 | 5 |
| 29 | isomeria (11.4) | 3 de 4 | Gorduras trans / Luz polarizada e atividade óptica | 800 | 0 | 2 |
| 30 | isomeria (11.4) | 4 de 4 | Isomeria óptica / Isomeria óptica nos medicamentos | 1299 | 2 | 2 |
| 31 | reacoes-organicas (11.5) | 1 de 3 | Substituição em alcanos / Substituição no benzeno / Orientação no anel aromático | 1325 | 3 | 4 |
| 32 | reacoes-organicas (11.5) | 2 de 3 | Adição em alcenos / Regra de Markovnikov / Oxidação e combustão | 1346 | 3 | 3 |
| 33 | reacoes-organicas (11.5) | 3 de 3 | Esterificação / Hidrólise de ésteres e salificação / Saponificação | 1043 | 3 | 1 |
| 34 | polimeros (11.6) | 1 de 3 | Polímeros e monômeros / Polímeros de adição | 1044 | 2 | 1 |
| 35 | polimeros (11.6) | 2 de 3 | Borrachas e copolímeros / Polímeros de condensação | 1326 | 3 | 3 |
| 36 | polimeros (11.6) | 3 de 3 | Termoplásticos e termofixos / Plásticos, reciclagem e o ambiente | 1314 | 1 | 1 |
| 37 | reacoes-organicas-no-cotidiano (11.7) | 1 de 2 | Hidrogenação de óleos e a margarina / Oxidação de álcoois e o bafômetro | 880 | 2 | 1 |
| 38 | reacoes-organicas-no-cotidiano (11.7) | 2 de 2 | Sabões e detergentes / Transesterificação e biodiesel | 789 | 1 | 3 |
| 39 | propriedades-dos-compostos-organicos (11.9) | 1 de 4 | Ponto de ebulição e tamanho da cadeia / Ponto de ebulição e tipo de interação | 1228 | 1 | 4 |
| 40 | propriedades-dos-compostos-organicos (11.9) | 2 de 4 | Polaridade e solubilidade / Densidade e viscosidade | 1111 | 1 | 4 |
| 41 | propriedades-dos-compostos-organicos (11.9) | 3 de 4 | Acidez dos compostos orgânicos | 930 | 2 | 1 |
| 42 | propriedades-dos-compostos-organicos (11.9) | 4 de 4 | Basicidade das aminas | 598 | 1 | 0 |
| 43 | bioquimica (11.10) | 1 de 4 | Carboidratos / Dissacarídeos e polissacarídeos | 1057 | 1 | 2 |
| 44 | bioquimica (11.10) | 2 de 4 | Lipídios, óleos e gorduras / Reações de óleos e gorduras / Gorduras e saúde: cis, trans e ômega | 1413 | 3 | 2 |
| 45 | bioquimica (11.10) | 3 de 4 | Aminoácidos / Proteínas e ligação peptídica | 748 | 1 | 2 |
| 46 | bioquimica (11.10) | 4 de 4 | Estrutura e desnaturação das proteínas / Enzimas | 836 | 0 | 2 |

**Átomo, radioatividade e ambiente**

| # | sub | parte | lições (tópicos) | palavras | exemplos | figuras |
|---|---|---|---|---|---|---|
| 47 | modelos-atomicos (2.1) | 1 de 3 | Ondas e ondas eletromagnéticas / Espectro eletromagnético | 1100 | 2 | 3 |
| 48 | modelos-atomicos (2.1) | 2 de 3 | Espectros de emissão e de absorção / O modelo de Bohr | 1052 | 1 | 3 |
| 49 | modelos-atomicos (2.1) | 3 de 3 | Saltos de energia no hidrogênio / Teste de chama, fogos e lâmpadas | 1347 | 2 | 1 |
| 50 | radioatividade (12.1) | 1 de 4 | A descoberta da radioatividade / Isótopos e estabilidade do núcleo / Emissões alfa, beta e gama | 1280 | 1 | 3 |
| 51 | radioatividade (12.1) | 2 de 4 | Leis da radioatividade / Séries radioativas / Meia-vida | 1137 | 4 | 2 |
| 52 | radioatividade (12.1) | 3 de 4 | Datação radioativa / Transmutação artificial / Fissão nuclear / Usinas nucleares | 1125 | 1 | 2 |
| 53 | radioatividade (12.1) | 4 de 4 | Fusão nuclear / Aplicações da radioatividade / Riscos, proteção e acidentes | 1190 | 0 | 0 |
| 54 | quimica-ambiental (13.1) | 1 de 1 | Aquecimento global / Chuva ácida e pH / Camada de ozônio | 1199 | 2 | 2 |
| 55 | descarte-e-reciclagem (13.2) | 1 de 1 | Lixo, pilhas e reciclagem / Descarte de pilhas e baterias | 672 | 1 | 0 |

- Partes mais curtas: Funções orgânicas (501 palavras, só funções mistas: completar com a leitura de estruturas de medicamentos e agrotóxicos, que é o descritor), Basicidade das aminas (598), Oxirredução 2 (657, casos especiais), Descarte e reciclagem (672). Mais longas: Metalurgia 1 (1 542), pH e pOH 3 (1 453), Teorias ácido-base 1 (1 445), Bioquímica 2 (1 413).
- **Enxuta (52):** Constante de equilíbrio 1+2 (1 677), Propriedades 3+4 (1 528), Bioquímica 3+4 (1 584). **Folgada (58):** dividir Metalurgia 1, pH e pOH 3 e Bioquímica 2.
- Tempo: cerca de 18 h de partes (20 minutos cada) e os blocos "Questões do PISM" (estudo das questões).

## 4. Repetição com os slides que já existem
| Assunto | Onde já está | O que o PISM III traz de novo | Recomendação |
|---|---|---|---|
| Modelo de Bohr, espectros, teste de chama | Química PISM I `modelo-bohr-1/2` (postulados, níveis K a Q, espectro contínuo e de linhas, energia do salto, saltos no hidrogênio, teste de chama, fogos e lâmpadas); Física PISM III `fisica-quantica-1/2/5/6` (ondas eletromagnéticas, espectro, Bohr, níveis) | ondas e espectro eletromagnético; ΔE em eV com os níveis do hidrogênio | Refazer as 3 partes (o edital põe Bohr no Módulo III), copiando telas e animações do PISM I (`animacoes-modelos.js`) e da Física do PISM III (`animacoes-espectro.js`, `ep-`; `animacoes-quantica.js`, `qt-`, níveis e espectroscópio) para o JS próprio. Anotar na nota que o PISM I já viu Bohr. |
| Agentes oxidante e redutor | Química PISM II `oxirreducao-e-nox-2` (lá "além do programa") | balanceamento por oxirredução e casos especiais | Oxirredução 1 retoma os agentes em 2 ou 3 telas (aproveitando `animacoes-nox.js`, `nx-`) e entra no balanceamento. |
| Química ambiental | PISM I `quimica-ambiental` (gases da chuva ácida); PISM II `quimica-ambiental-1/2` (CFC e ozônio, smog, fontes de energia) | aquecimento global e efeito estufa, pH da chuva ácida, reações do ozônio | Parte única nova, com as animações `am-smog`, `am-ozonio` e `am-sol` do PISM II copiadas. |
| Funções orgânicas | PISM II `funcoes-organicas-1..4` (todas as funções) | só funções mistas em moléculas reais | Parte curta: reconhecer funções em medicamentos, alimentos e agrotóxicos (uma tela de retomada, o resto leitura de estruturas). |
| Interações e solubilidade | PISM II `forcas-intermoleculares-1/2` e `polaridade-2` | PE e solubilidade dos orgânicos, acidez e basicidade | Aprofunda: Propriedades 1 e 2 começam com uma tela de retomada (animação `po-` do PISM II). |
| Gorduras cis e trans | 11.4 Gorduras trans, 11.7 Hidrogenação e 11.10 Gorduras e saúde (a própria apostila repete) | — | Nas três partes, cada uma trata do seu ângulo (isomeria; reação; saúde), com nota de onde o outro já apareceu. |

## 5. Além do programa (manter com nota, como nos estudos anteriores)
- 8.1 **Lei da velocidade** (ordem e expoentes experimentais): o edital pede rapidez média e teoria das colisões.
- 8.2 **Luz e eletricidade** como fatores (o edital lista temperatura, concentração e superfície).
- 9.1 **quociente Q e grau de equilíbrio α**; 9.3 **lei de Ostwald, efeito do íon comum, indicadores**: a apostila decidiu manter (fronteiras de 09/11/2026); o edital pede K, Ka, Kb, pH e pOH.
- 10.3 **cloro-soda** e prioridade de descarga detalhada (o edital: montagem, funcionamento e galvanização).
- 11.4 **tautomeria** e **luz polarizada**; 11.5 **orientação no anel aromático** (orto, meta, para) e **Regra de Markovnikov** (produto da hidratação, sem mecanismo); 11.9 **densidade e viscosidade**.
- 12.1 **séries radioativas, transmutação artificial e datação**: "importância da descoberta" no edital; manter.
- Excesso de nada no Módulo III: Kp, Kps, hidrólise salina, tampão, Faraday e mecanismos já foram para o Aprofundamento (plano, 09/11/2026).

## 6. Reaproveitamento (JS e figuras)
- **Química do PISM I:** `animacoes-modelos.js` (Bohr, salto do elétron, teste de chama), `animacoes-qui-a..h.js` (`q1g-chuva`, `q1g-bolhas`, `qf-ions`, `qf-ruptura`: chuva ácida, bolhas de gás, íons em solução).
- **Química do PISM II:** `animacoes-nox.js` (nx-escala, nx-lamina: a lâmina de zinco no sulfato de cobre, base da pilha de Daniell), `animacoes-entalpia.js` (en-morro: diagrama de energia com e sem catalisador, para Ea e complexo ativado), `animacoes-polaridade.js` e `animacoes-solubilidade.js` (interações e solubilidade), `animacoes-funcoes.js`/`animacoes-funcoes2.js` e o motor de moléculas `QuarksMolHc` de `animacoes-hidrocarbonetos.js` (estruturas, ésteres, sabões `fq-ester`, `fq-neutraliza`), `animacoes-ambiental.js` (am-smog, am-ozonio, am-sol), `animacoes-concentracao.js` (íons em solução, para pH).
- **Química do IF:** `animacoes-acidos-bases.js` (ionização, indicadores), `animacoes-reacoes.js`.
- **Física do PISM III:** `animacoes-espectro.js` (ep-onda, ep-espectro), `animacoes-quantica.js` (qt-niveis, qt-espectroscopio), `animacoes-geradores.js` (gr-pilhas) e `animacoes-corrente.js` (co-eletrons: elétrons no fio da pilha e da eletrólise).
- **Novas (não existem):** partículas colidindo com orientação e energia (teoria das colisões), gráfico concentração × tempo se desenhando (velocidade média e equilíbrio), balança do equilíbrio que se desloca (Le Chatelier), escala de pH com indicador mudando de cor, pilha de Daniell com elétrons no fio e ponte salina, cuba eletrolítica e galvanoplastia, alto-forno, metal de sacrifício, isômeros cis/trans girando e o espelho dos enantiômeros, cadeias de polímero se formando, micela de sabão, decaimento alfa/beta e curva da meia-vida, fissão em cadeia, efeito estufa.

## 7. Falhas encontradas (só listadas; nada corrigido)
- **AE do 3º ano (`apostilas/ae/pism3/quimica/ordem.md`)** sem unidades para 10.4 Metalurgia, 11.7 Reações orgânicas no cotidiano e 13.2 Descarte e reciclagem, que estão no edital e na apostila desde 23/11/2026.
- **Ordem do AE contra o texto da apostila:** constante-de-equilibrio antes de teorias-acido-base (a 9.1 diz que o aluno "conheceu" a seta dupla em Teorias ácido-base) e propriedades-dos-compostos-organicos antes de isomeria (a 11.9 diz "que você viu em **Isomeria**").
- **`apostilas/pism3/quimica/plano.md`:** o cabeçalho ainda diz "Atualizado em 09/11/2026", não descreve a versão de 23/11/2026 e mantém "Em aberto para o dono" itens já resolvidos (Metalurgia).
- **Os `novo-v-*.md`** repetem a teoria dos `cap*.md` sem as correções e sem dizer que vale o `cap*.md`.
- **Repetição dentro da apostila:** gorduras cis e trans aparecem em 11.4, 11.7 e 11.10.
- **Bohr nos slides do PISM I:** `modelo-bohr-1/2` cobre o descritor do Módulo III; com o PISM III refeito, o assunto passa a estar nos dois cursos (decisão do dono se fica nos dois).
