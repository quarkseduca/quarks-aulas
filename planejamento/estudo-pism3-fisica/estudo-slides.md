# Estudo: slides de Física do PISM III (padrão atual, reaproveitamento e animações)

Data: 07/12/2026. Só estudo: nenhuma parte criada, nenhum commit (a única escrita é este relatório). Molde: `../estudo-pism2-matematica/estudo-slides.md`.

**Fontes**
- `quarks-aulas`, branch `claude/nifty-hawking-xye2xh` (igual ao `main` d68dd2e). Lidos os cabeçalhos, `data-nome` e `data-anima` de `aulas/fisica/pism1`, `aulas/fisica/pism2`, `aulas/fisica/if`, `aulas/quimica/pism1/modelo-bohr-*` e `aulas/quimica/if/modelos-*`; os nomes registrados em todos os `animacoes-*.js` dessas pastas.
- Laboratórios da gestão: `quarks-gestao/laboratorios/fisica/pism3/` (26 páginas de simulador), só como ideia de animação.
- Cronograma atual `pism3/fisica` (4 capítulos, 26 partes, nenhuma pronta) e `quarks-cerebro/apostilas/ae/pism3/fisica/ordem.md`.
- Medida por script: `/tmp/claude-0/s/833791140277/scratchpad/fis3m.py` (o mesmo `medir.py` da Física do PISM II).

---

## 1. O padrão atual

### 1.1 Números (por script)
"Palavras por tela" = texto visível das telas de conteúdo (sem capa, questões, notas, resolução e SVG; cada fórmula conta 1).

| | Física PISM I | **Física PISM II** (referência) | Física IF |
|---|---|---|---|
| Arquivos | 60 partes + 11 blocos, 14 js, 79 nomes | **75 partes + 14 blocos, 28 js, 179 nomes** | 30 partes + 6 blocos, 6 js, 25 nomes |
| Telas por parte | 12 a 20 (16,1) | **11 a 24 (16,8)** | 9 a 23 (15,4) |
| Palavras por tela | 65 (mediana 64) | **74 (mediana 73)** | 62 |
| Questões por parte | 2 a 4 (3,0) | **3 a 4 (3,9)** | 2 a 4 (3,0) |
| Passos da resolução | 1 228, média 22 letras, máx. 60 | **1 745, média 27, máx. 65** | 424, média 35, máx. 69 |
| Rótulo da questão | "Questão N · Modelo PISM" (142); bloco "PISM I AAAA · Questão N" (46) e "· Discursiva N" (14) | "Questão N · Modelo PISM" (225) e "· Discursiva" (41); bloco "PISM II AAAA · Questão N" (48), "PISM III AAAA · Questão N" (13) | "Questão N · Modelo IF" (78) |
| `data-nome` com o assunto | 219 de 235 | **375 de 375** | 28 de 117 |
| Código do banco nas notas | 235 de 235 | 372 de 375 | 117 de 117 |
| Discursivas | 32 | **79** | 0 |
| `.compacta` | 19 | 27 | 3 |
| Partes com animação de JS | 58 de 60 | **75 de 75** | 22 de 30 |
| Arquivos com `@keyframes` | 46 | 64 | 31 |
| Comentário "Fonte" | 155 a 1 112 letras (524) | 438 a 1 038 (679) | 242 a 757 (428) |
| Telas sem notas | 0 de 1 043 | 0 de 1 374 | 0 de 501 |
| Resolução com `.atencao` e `.erros` | 235 de 235 | 375 de 375 | 117 de 117 |

**Conclusão:** o PISM III segue a Física do PISM II, a mais recente e a mais completa:
- cerca de 17 telas e 70 palavras por tela (densidade média);
- 3 a 4 questões por parte, com pelo menos uma discursiva quando o lote tiver;
- passos de 20 a 35 letras;
- `data-nome` com o assunto em toda questão;
- código FIS- na nota;
- animação de JS em toda parte.

A prova do PISM III tem discursivas de Física (o número exato por ano está no estudo das questões), então o molde de discursiva (itens a, b, c com critério) é obrigatório nos blocos.

### 1.2 Anatomia de uma parte (igual à da Física do PISM II)
1. Capa: "Assunto · Parte k de n" e o título da parte no h1.
2. Abertura com um fenômeno do dia a dia.
3. Teoria: definição, fórmula, unidade e figura animada, na ordem da apostila.
4. Exemplos com resolução um clique por linha.
5. Atenções.
6. 3 ou 4 questões (`.questao`, `.area-resolucao`, `.pilula-pausa`, `.painel-questao`, `aside.resolucao`).
7. Resumo.
8. "A seguir".

O JS fica em `aulas/fisica/pism3/animacoes-<assunto>.js` (`window.QuarksAnimacoes[nome] = {inicia, roda, zera}`, `data-anima`, com prefixo próprio por arquivo).

---

## 2. O que já existe e pode ser reaproveitado

### 2.1 Slides do IF de Física (`aulas/fisica/if`)
O IF é do 9º ano: o conteúdo é raso e não tem lei de Coulomb, campo, capacitor, magnetismo nem física moderna.

| Parte do IF | Telas úteis | Para qual parte do PISM III | Reaproveitar |
|---|---|---|---|
| `circuitos-1` | O fio do carregador, Elétrons livres, Intensidade da corrente, Resistência, Circuito simples, Aberto ou fechado | Corrente elétrica e resistores · Parte 1 | **Animações `el-eletrons` (elétrons andando no fio) e `el-carga`**; abertura do carregador. Teoria a refazer (falta i = Δq/Δt com carga do elétron, sentido convencional, gráfico i×t). |
| `circuitos-1` | Lei de Ohm: medidas; Primeira lei de Ohm; Do que depende R | Corrente e resistores · Parte 2 | Figura do resistor e tabela U×i; a segunda lei (ρL/A) tem de ser feita do zero. |
| `circuitos-2` | Em série, Em paralelo, Série × paralelo, Resistência equivalente | Associação de resistores · Parte 1 | Esquemas de série e paralelo (pisca-pisca e casa) como abertura; nada de mista, curto-circuito nem ponte. |
| `consumo-energia-1` | P = U·i, disjuntor, inverno e verão, brilho das lâmpadas, kWh, a conta de luz | Potência e energia elétrica · Partes 1 e 2 | **`el-medidor` (o relógio de luz girando)**; exemplos do chuveiro e da conta. |
| `consumo-energia-2` | Eficiência, selo Procel | Potência e energia · Parte 2 | Só como exemplo de contexto. |
| `usinas` | Da usina até a casa, Por que tensão alta | Indução · Parte 2 (transformadores) | Figura da linha de transmissão; a teoria do transformador (U₁/U₂ = N₁/N₂) é nova. |
| `ondas-eletromagneticas-1`, `radiacoes-saude` | O espectro, Frequência e energia | Física quântica (E = hf) | `ondas-espectro`, como faixa do espectro. |

### 2.2 Outras pastas do quarks-aulas
- **Química do PISM I** `modelo-bohr-1/2` (`animacoes-modelos.js`: `quic-atomo`, `quic-bohr-salto`, `quic-niveis`, `quic-espiral`): átomo de Bohr, salto entre níveis com fóton e escada de níveis. Copiar para o Modelo de Bohr e os Espectros (com En = −13,6/n² eV, que a Química não usa).
- **Física do PISM II**:
  - `animacoes-cor.js` (`oo-cor-espectro`, `oo-cor-prisma`): espectro contínuo e prisma, base para espectros de emissão e absorção;
  - `animacoes-ondas-b.js` (`oo-onda-b-young`, `oo-onda-b-espectro`): fenda dupla, base para a dualidade onda-partícula;
  - `animacoes-mhs-*` (MCU projetado): base para a espira girando e a senoide da corrente alternada.
- **Física do PISM I**: o desenho de vetores de força (`din-*`, `din2-*`) serve para a superposição na Lei de Coulomb, e o movimento circular (`circ-mcu`) para a carga em campo magnético (R = mv/qB).
- Nenhum slide hoje desenha linhas de campo, ⊙/⊗, regra da mão direita, capacitor ou circuito com gerador: isso tudo é novo.

### 2.3 Laboratórios da gestão (`laboratorios/fisica/pism3`, só ideia)
Há 26 simuladores em canvas (cerca de 350 a 430 KB cada, grandes demais e interativos demais para copiar): `cargas`, `coulomb`, `campo`, `potencial`, `ddp`, `condutores`, `capacitores`, `associacao-capacitores`, `corrente`, `resistividade`, `resistores`, `associacao`, `circuitos`, `geradores`, `potencia`, `consumo`, `imas`, `campomag`, `solenoide`, `forcamag`, `forca-fio`, `inducao`, `transformador`, `relatividade`, `fotoeletrico`, `espectros-atomicos`, `dualidade`, `atomo` (e `nuclear`, `fissao-fusao`, `massa-energia`).
- Servem de **referência visual** (cores das cargas, desenho das linhas de campo, painel do fotoelétrico, relógio de luz da relatividade), para manter a mesma linguagem entre o laboratório e o slide.
- Nos slides, refazer em SVG leve com JS curto; não embutir o canvas.
- `nuclear` e `fissao-fusao` estão fora do edital (física nuclear ficou fora em 08/11/2026).

---

## 3. Animações propostas (cerca de 75 em 10 arquivos)
Regras: só se move a tela aberta e depois que a figura aparece; movimento lento, ciclos de 4 a 7 s, sem piscar; nada na zona da câmera; `prefers-reduced-motion` desliga o movimento (quadro final parado); o que acontece uma vez (capacitor carregando, gráfico se desenhando) toca e fica.

| Arquivo (prefixo) | Partes | Animações |
|---|---|---|
| `animacoes-eletrostatica.js` (`es-`) | Carga e eletrização 1 e 2, Lei de Coulomb 1 e 2 | `es-atrito` (elétrons passando do pano para o bastão), `es-contato` (cargas se repartindo entre esferas iguais), `es-inducao` (separação de cargas e o fio-terra), `es-eletroscopio` (folhas abrindo), `es-pendulo` (atração e repulsão), `es-coulomb` (as setas F crescendo quando d diminui, 1/d²), `es-superposicao` (soma das forças na carga do meio) |
| `animacoes-campo.js` (`cp-`) | Campo e potencial 1 e 2 | `cp-linhas` (linhas saindo da + e entrando na −, desenhadas uma a uma), `cp-dipolo`, `cp-placas` (campo uniforme e carga de prova acelerando), `cp-equipot` (círculos equipotenciais), `cp-trabalho` (carga levada de A a B, W = qU), `cp-blindagem` (cargas na superfície do condutor, campo nulo dentro, gaiola de Faraday) |
| `animacoes-capacitores.js` (`ca-`) | Capacitores 1 e 2 | `ca-carga` (placas recebendo + e −, curva Q×t subindo), `ca-dieletrico` (moléculas polarizando e U caindo), `ca-energia` (área do gráfico Q×U), `ca-serie`, `ca-paralelo` |
| `animacoes-corrente.js` (`co-`) | Corrente e resistores 1 e 2 | `co-eletrons` (adaptado de `el-eletrons`: deriva lenta e o sentido convencional ao contrário), `co-secao` (carga atravessando a secção, i = Δq/Δt), `co-grafico-it` (área = carga), `co-ohm` (reta U×i), `co-fio` (R crescendo com L e caindo com A) |
| `animacoes-circuitos.js` (`ci-`) | Associação 1 e 2, Instrumentos, Geradores, Kirchhoff | `ci-serie`, `ci-paralelo` (lâmpadas acendendo com o brilho certo), `ci-mista` (redução passo a passo do circuito, um bloco por clique), `ci-curto` (corrente pegando o atalho e a lâmpada apagando), `ci-amperimetro` (em série), `ci-voltimetro` (em paralelo), `ci-gerador` (a reta U = ε − r·i e o ponto de operação), `ci-receptor`, `ci-malha` (Kirchhoff: corrente nos nós e soma das tensões na malha) |
| `animacoes-potencia.js` (`pt-`) | Potência e energia 1 e 2 | `pt-joule` (resistor esquentando), `pt-chuveiro` (inverno e verão: R menor, P maior), `pt-medidor` (de `el-medidor`), `pt-conta` (kWh somando na fatura) |
| `animacoes-magnetismo.js` (`mg-`) | Campo magnético 1 e 2 | `mg-ima` (linhas do N para o S e limalha se orientando), `mg-bussola` (agulha girando perto do ímã e do fio), `mg-terra` (polo norte geográfico = sul magnético), `mg-fio` (círculos em volta do fio, regra da mão direita), `mg-espira`, `mg-solenoide` (campo uniforme dentro) |
| `animacoes-forca-magnetica.js` (`fm-`) | Força magnética 1 e 2 | `fm-mao` (regra da mão direita ou do tapa: v, B e F em 3 eixos), `fm-circular` (carga fazendo o círculo, R = mv/qB), `fm-helice` (opcional, além do programa), `fm-fio` (fio empurrado entre os polos), `fm-motor` (espira girando, comutador) |
| `animacoes-inducao.js` (`in-`) | Indução 1 e 2 (e Corrente alternada e transformadores) | `in-fluxo` (Φ = B·A·cos θ: espira inclinando), `in-ima-bobina` (ímã entrando, galvanômetro desviando para um lado e, saindo, para o outro: Lenz), `in-gerador` (espira girando, a senoide da fem desenhada ao lado), `in-transformador` (primário e secundário, as setas do fluxo no núcleo, U₂/U₁ = N₂/N₁), `in-transmissao` (alta tensão nas torres) |
| `animacoes-moderna.js` (`mo-`) | Relatividade 1 e 2, Física quântica 1 e 2 | `mo-relogio-luz` (o pulso de luz em zigue-zague no trem: dilatação do tempo), `mo-gamma` (curva γ×v/c), `mo-contracao` (régua encurtando no sentido do movimento), `mo-corpo-negro` (opcional: curva deslocando com T), `mo-fotoeletrico` (fótons batendo na placa: abaixo da frequência de corte nada sai, mesmo com muita luz; acima, saem elétrons com Ec = hf − W), `mo-grafico-ec` (reta Ec×f, corte e inclinação h), `mo-bohr` (de `quic-bohr-salto`: salto com fóton de cor certa), `mo-niveis` (escada En = −13,6/n² com as séries), `mo-espectros` (emissão e absorção do mesmo gás, linhas nos mesmos lugares), `mo-dualidade` (fenda dupla com elétrons chegando um a um e as franjas aparecendo) |

### 3.1 Cuidados
- **Zona da câmera** (nada abaixo de y = 720 à esquerda de x = 620): os esquemas de circuito são largos e baixos. Desenhar o circuito na metade direita ou no alto, e deixar o canto inferior esquerdo para texto curto ou vazio. Isso vale em especial para `ci-mista` e `ci-malha`, que pedem 600 a 900 px de largura.
- **Esquemas de circuito:** um símbolo só para cada elemento em todo o curso, conferido com a apostila (resistor em zigue-zague ou retângulo, o mesmo da apostila; gerador com traço longo e curto; amperímetro e voltímetro em círculo com A e V). Nas questões, redesenhar o circuito da prova em SVG, com o mesmo traçado.
- **Vetores fora do plano:** ⊙ (saindo) e ⊗ (entrando) desenhados em SVG (círculo com ponto ou com X), nunca o caractere Unicode, que varia com a fonte. A regra da mão direita precisa de um desenho de mão próprio, simples, no traço da marca: fazer uma vez só e reutilizar nas duas partes.
- **3D:** no `fm-mao` e no `in-fluxo`, usar perspectiva fixa com eixos rotulados (x, y, z). Se girar, que seja só um balanço de ±15°, para não confundir o sentido.
- **Gráficos:** U×i, i×t, Q×U, Ec×f e γ×v/c no desenhador de gráficos já usado na Física do PISM I e do PISM II. A curva se desenha uma vez e fica (como o ajuste de `t = Math.min(t, ciclo − 0,5)` do funtrig), sem piscar a cada ciclo.
- **Cores:** carga positiva e negativa, campo e corrente com as mesmas cores em todo o curso (seguir a convenção dos laboratórios: + em vermelho-alaranjado, − em roxo ou azul-lilás, nunca azul-marinho no fundo). Linhas de campo B em cor diferente das de E.
- **Fórmulas longas:** a capacitância equivalente, a equação do gerador com receptor, o γ e a energia do fotoelétrico vão em linha própria, nunca na zona da câmera.
- **Além do programa:** hélice, corpo negro e tudo de física nuclear (que ficou fora do edital) só com nota.

---

## 4. Checklist de produção (por parte)
1. Assunto, parte e h1 batem com a sequência aprovada; o "A seguir" anuncia o arquivo seguinte com o título dele.
2. Todos os blocos da apostila listados para a parte entram completos (definição, fórmula, unidade, exemplos, atenções, resumo).
3. Exemplos um clique por linha; contas conferidas em Python.
4. 3 ou 4 questões Modelo PISM III (ou Modelo Livros `pism3-fisica-sala-*`), nunca gêmeas, nunca `ae-portal`, nunca as oficiais reservadas para os blocos; pelo menos uma discursiva quando o lote tiver; código FIS- na nota; nenhum "aula" no enunciado.
5. `aside.resolucao` com dados, passos curtos (20 a 35 letras), resposta, `.atencao` e `.erros`.
6. Figura animada em toda parte, com prefixo próprio, `prefers-reduced-motion` respeitado e `node --check` limpo.
7. `python3 build.py <parte>`, `zona.py` com 0 problemas e captura de 3 ou mais telas (e um vídeo curto da animação principal).
8. No fim: cronograma marcado, `build.py`, `build.py --sistema ../quarks-gestao/slides`, `scripts/verificar_tudo.py` e commit nos dois repositórios.
