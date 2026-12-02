# Handoff de Design — USICOCO (desktop 1440 + mobile 375)

> Fonte de verdade do design system e das telas. Extraído nó por nó do arquivo
> Figma via Plugin API em 2026-12-02 — não reconstruído de memória.
>
> Este documento existe porque o handoff já teve que ser refeito duas vezes por
> só trafegar em chat. Ao mudar o Figma, atualizar aqui.

**Arquivo:** `2woGwzx3GVcQ5ysti2NFxJ` — "USICOCO - Site Institucional"
https://figma.com/design/2woGwzx3GVcQ5ysti2NFxJ

**Páginas:** 00 Assets (0:1) · 01 Moodboards (2:2) · Capa (20:2) · Fundamentos/Cores (20:3) ·
Fundamentos/Tipografia (20:4) · Fundamentos/Espaçamento & Grid (20:5) · COMPONENTES (20:6) ·
Botão (20:7) · Selo (20:8) · Card (20:9) · Card de Máquina (20:10) · Card de Produto (20:11) ·
Header (20:12) · Rodapé (20:13) · Ícones (20:14) · Telas/Home (35:2)

**Totais:** 90 variáveis em 6 coleções · 12 estilos de texto · 2 estilos de efeito ·
18 componentes publicáveis.

**Telas** (as duas na página Telas/Home, lado a lado):

| Breakpoint | Frame | Tamanho |
| ---------- | ------------------- | --------- |
| Desktop | `Home` `35:3` | 1440×6026 |
| Mobile | `Home · 375` `66:189` | 375×7748 |

5 seções + header e rodapé em cada. Seções 1–7 descrevem o desktop e o sistema compartilhado;
a seção 8 descreve só o que muda no mobile.

---

## 1. Primitivos — coleção "Primitivos", modo único "Valor" (27)

Não usar primitivo direto em componente. Existem só como fonte dos aliases.

|                          |                         |                            |
| ------------------------ | ----------------------- | -------------------------- |
| grafite/900 `#0C1118`    | grafite/800 `#0F151D`   | grafite/700 `#141C26`      |
| grafite/600 `#1A2430`    | grafite/500 `#273340`   | grafite/400 `#3A4857`      |
| grafite/300 `#7E8B9C`    | grafite/200 `#93A1B3`   | grafite/100 `#C9D2DC`      |
| grafite/50 `#F2F4F7`     |                         |                            |
| azul/700 `#0E4F8A`       | azul/600 `#1557A0`      | azul/500 `#1B6FB8`         |
| azul/400 `#2176BD`       | azul/300 `#5EA8E5`      | azul/200 `#BBDCF7`         |
| amarelo/600 `#D99F00`    | amarelo/500 `#FFC20E`   | amarelo/300 `#FFD75E`      |
| verde/600 `#2E7D46`      | verde/500 `#3FA45C`     | verde/300 `#5FBF80`        |
| neutro/branco `#FFFFFF`  | neutro/preto `#000000`  |                            |
| selo-verde/900 `#0F2419` | selo-azul/900 `#101F2D` | selo-amarelo/900 `#2A2208` |

## 2. Cor — coleção "Cor", modo único "Escuro" (28)

Tema escuro só. Formato: token → primitivo (= hex efetivo) [escopo]

| Token                         | Primitivo        | Hex       | Escopo                 |
| ----------------------------- | ---------------- | --------- | ---------------------- |
| cor/fundo/base                | grafite/900      | `#0C1118` | FRAME_FILL, SHAPE_FILL |
| cor/fundo/superficie          | grafite/700      | `#141C26` | FRAME_FILL, SHAPE_FILL |
| cor/fundo/superficie-alta     | grafite/600      | `#1A2430` | FRAME_FILL, SHAPE_FILL |
| cor/fundo/inverso             | grafite/50       | `#F2F4F7` | FRAME_FILL, SHAPE_FILL |
| cor/borda/padrao              | grafite/500      | `#273340` | STROKE_COLOR           |
| cor/borda/forte               | grafite/400      | `#3A4857` | STROKE_COLOR           |
| cor/texto/primario            | grafite/50       | `#F2F4F7` | TEXT_FILL              |
| cor/texto/secundario          | grafite/200      | `#93A1B3` | TEXT_FILL              |
| cor/texto/suave               | grafite/300      | `#7E8B9C` | TEXT_FILL              |
| cor/texto/inverso             | grafite/900      | `#0C1118` | TEXT_FILL              |
| cor/texto/link                | azul/300         | `#5EA8E5` | TEXT_FILL              |
| cor/marca/azul                | azul/500         | `#1B6FB8` | FRAME_FILL, SHAPE_FILL |
| cor/marca/azul-profundo       | azul/700         | `#0E4F8A` | FRAME_FILL, SHAPE_FILL |
| cor/marca/azul-sinal          | azul/300         | `#5EA8E5` | FRAME_FILL, SHAPE_FILL |
| cor/marca/amarelo             | amarelo/500      | `#FFC20E` | FRAME_FILL, SHAPE_FILL |
| cor/marca/verde               | verde/500        | `#3FA45C` | FRAME_FILL, SHAPE_FILL |
| cor/acao/primaria-fundo       | amarelo/500      | `#FFC20E` | FRAME_FILL, SHAPE_FILL |
| cor/acao/primaria-fundo-hover | amarelo/600      | `#D99F00` | FRAME_FILL, SHAPE_FILL |
| cor/acao/primaria-texto       | grafite/900      | `#0C1118` | TEXT_FILL              |
| cor/acao/secundaria-borda     | grafite/400      | `#3A4857` | STROKE_COLOR           |
| cor/acao/secundaria-texto     | grafite/50       | `#F2F4F7` | TEXT_FILL              |
| cor/acao/whatsapp-fundo       | azul/500         | `#1B6FB8` | FRAME_FILL, SHAPE_FILL |
| cor/acao/whatsapp-fundo-hover | azul/700         | `#0E4F8A` | FRAME_FILL, SHAPE_FILL |
| cor/acao/whatsapp-texto       | neutro/branco    | `#FFFFFF` | TEXT_FILL              |
| cor/estado/foco               | azul/300         | `#5EA8E5` | STROKE_COLOR           |
| cor/selo/fundo-sustentavel    | selo-verde/900   | `#0F2419` | FRAME_FILL, SHAPE_FILL |
| cor/selo/fundo-tecnico        | selo-azul/900    | `#101F2D` | FRAME_FILL, SHAPE_FILL |
| cor/selo/fundo-etapa          | selo-amarelo/900 | `#2A2208` | FRAME_FILL, SHAPE_FILL |

### Contraste (WCAG 2.1, recalculado 2026-12-02)

- `cor/texto/suave` `#7E8B9C` sobre `cor/fundo/base` `#0C1118` = **5.47:1** — passa AA normal.
- `cor/texto/suave` sobre `cor/fundo/superficie` `#141C26` = **4.95:1** — passa AA normal.

Era `#5B6778` (3.3:1, reprovava AA). **Não voltar atrás:** `#7E8B9C` é o piso do texto de apoio.

## 3. Tipografia — coleção "Tipografia", modo "Valor" (14)

| Token                                                                   | Valor                                            | Escopo      |
| ----------------------------------------------------------------------- | ------------------------------------------------ | ----------- |
| fonte/display                                                           | "Space Grotesk"                                  | FONT_FAMILY |
| fonte/corpo                                                             | "Inter"                                          | FONT_FAMILY |
| fonte/mono                                                              | "IBM Plex Mono"                                  | FONT_FAMILY |
| tamanho-fonte/3xl · 2xl · xl · lg · md · base · sm · xs · 2xs · numeral | 64 · 48 · 32 · 20 · 18 · 16 · 14 · 12 · 10 · 230 | FONT_SIZE   |
| tamanho-fonte/numeral-compacto | 96 — par mobile do numeral (230) | FONT_SIZE |

### Estilos de texto (12)

Todos com `fontFamily` e `fontSize` ligados a variável.

| Estilo             | Fonte                | Tamanho/entrelinha | Tracking |
| ------------------ | -------------------- | ------------------ | -------- |
| Display/XL         | Space Grotesk Bold   | 64/66px            | −3%      |
| Display/L          | Space Grotesk Bold   | 48/52px            | −3%      |
| Titulo/H2          | Space Grotesk Bold   | 32/38px            | −2%      |
| Titulo/H3          | Space Grotesk Medium | 20/28px            | −1%      |
| Corpo/Grande       | Inter Regular        | 18/30px            | 0        |
| Corpo/Base         | Inter Regular        | 16/27px            | 0        |
| Corpo/Pequeno      | Inter Regular        | 14/22px            | 0        |
| Label/Mono         | IBM Plex Mono Medium | 12/16px            | +10%     |
| Label/Mono Pequeno | IBM Plex Mono Medium | 10/14px            | +10%     |
| Botao              | Space Grotesk Bold   | 14/20px            | −1%      |
| Numeral/Etapa      | Space Grotesk Bold   | 230/160px          | −5%      |
| Numeral/Etapa Compacto | Space Grotesk Bold | 96/72px | −5% |

**Numeral/Etapa:** 230px vem do token `tamanho-fonte/numeral`, não hardcoded.
Sobrescrever `fontSize` direto no nó desacopla o estilo de texto — já aconteceu uma vez.
Mexer no token, não no nó.

## 4. Espaçamento, raio, tamanho

**Espaçamento (14)** [WIDTH_HEIGHT, GAP]
`espaco/0` 0 · 1 4 · 2 8 · 3 12 · 4 16 · 5 24 · 6 32 · 7 40 · 8 48 · 9 64 · 10 80 · 11 96 · 12 128 · 13 160

**Raio (2)** [CORNER_RADIUS]
`raio/0` 0 · `raio/completo` 999

A linguagem visual é de **canto reto em tudo**. Varredura nó por nó em 2026-12-02 (Botão,
Selo, Card, Card de Máquina, Card de Produto, Header, Rodapé): todo contêiner usa `raio/0`
— **inclusive o do Selo, que não é pill.**

`raio/completo` está ligado a um único nó: o "Ponto" de 7×7 do Selo, que é uma **ELLIPSE**.
Corner radius não tem efeito em elipse, então hoje `raio/completo` não produz nenhum
resultado visual no arquivo. Fica como porta de entrada para um pill futuro; se nada passar
a usá-lo, é candidato a remoção.

> Correção: até 2026-12-02 esta linha dizia que `raio/completo` valia para o contêiner do
> Selo. Era afirmação não verificada e induzia a erro — quem implementasse arredondaria um
> componente que é reto.

**Tamanho (5)** [WIDTH_HEIGHT]
`largura/conteudo` 1200 · `largura/conteudo-mobile` 343 · `largura/texto` 680 ·
`altura/header` 80 · `alvo/minimo` 44

`largura/conteudo-mobile` 343 = 375 − 2× `espaco/4`. `altura/header` 80 é o mesmo nos dois
breakpoints.

`altura/header` 80 é o mesmo número que alimenta `--altura-header` no `base.css` e o offset
do `useScrollSpy`. Hoje o CSS tem `5rem` = 80px: já casa, mas são duas fontes de verdade —
ao trocar, trocar nos dois.

## 5. Estilos de efeito (2)

| Estilo         | Efeito                                           |
| -------------- | ------------------------------------------------ |
| Sombra/Bloco   | drop-shadow `0 12px 28px -8px rgba(0,0,0,0.45)`  |
| Sombra/Máquina | drop-shadow `0 30px 48px -10px rgba(0,0,0,0.40)` |

Alpha da Sombra/Máquina = **0.40**. Veio de 0.55, que manchava o bloco azul.

Onde está aplicada: no nó "Foto da máquina" das 4 **instâncias** da Home, não no master do
componente (no master os dois estilos estão definidos mas não aplicados). **A sombra é do
recorte da máquina, nunca do bloco de cor.**

## 6. Componentes (18: 5 conjuntos + 5 avulsos + 8 ícones)

Conjuntos: Botão, Selo, Card, Card de Máquina, Card de Máquina · Compacto.
Avulsos: Card de Produto, Header, Rodapé, Header · Mobile, Rodapé · Mobile.
Os três componentes de mobile estão descritos na seção 8.

### Botão — COMPONENT_SET `25:20`, 9 variantes

- Variante: Primário | Secundário | WhatsApp
- Estado: Padrao | Hover | Foco
- Props: Rótulo (TEXT)

Primário = amarelo, **só uma vez por seção**. Secundário = outline, apoio.
WhatsApp = azul, exclusivo do contato. Altura mínima 44px via `alvo/minimo`.
Em código: `<Button variant="primario|secundario|whatsapp">`.

**Regra do botão de e-mail (decisão do cliente, 2026-12-02): e-mail é SEMPRE Secundário**,
nos dois breakpoints e em qualquer seção. O amarelo/Primário fica reservado ao CTA do Hero.
Aplicado em Contato e Rodapé, desktop e mobile.

### Selo — COMPONENT_SET `25:32`, 3 variantes

- Tom: Sustentável | Técnico | Etapa
- Props: Rótulo (TEXT)

Monoespaçada. Sustentável = verde, só eixo sustentabilidade. Técnico = azul, dado de
operação. Etapa = amarelo, numeração da linha. **Nunca mais de um selo por bloco.**

### Card — COMPONENT_SET `32:11`, 2 variantes

- Mídia: Com ícone | Sem ícone
- Props: Título (TEXT), Corpo (TEXT)

Mapeia 1:1 o `Card.tsx`. Previsto para Diferenciais.
**ATENÇÃO: 0 instâncias na Home hoje** — ver Pendências.

### Card de Máquina — COMPONENT_SET `28:118`, 8 variantes

- Tom: Azul | Amarelo | Verde | Tinta
- Posição: Esquerda | Direita
- Props: Título (TEXT), Descrição (TEXT), Numeral (TEXT)

Variante 1200×420. Filhos: Mídia 560×420 + Conteúdo 576×161.

| Posição  | Layout                         |
| -------- | ------------------------------ |
| Esquerda | Mídia @0,0 · Conteúdo @624,130 |
| Direita  | Conteúdo @0,130 · Mídia @640,0 |

Dentro de Mídia:

- **"Foto da máquina"** — 420×440, @−70,−10 (Esquerda) / @210,−10 (Direita). Sangra 70px pra fora do bloco.
- **"Numeral"** — 242×160, @300,−34 (Esquerda) / @−4,−34 (Direita). Contorno 3px, sem preenchimento. Sempre no lado oposto ao sangramento, senão desaparece atrás da máquina.
- **"Instrução"** — texto de orientação; ocultar na instância (já está oculto nas 4 da Home).

**Tom:** usar só **Azul e Tinta**, alternando. Amarelo e Verde existem mas **não** devem ser
usados em A Linha — amarelo é exclusivo de CTA/numeração, verde é exclusivo de
sustentabilidade/Produtos. Bloco grande nessas cores gasta o sinal e compete com os CTAs.

**Contraste:** as máquinas são pintadas num azul médio (~`#2176BD`) muito próximo de
`cor/marca/azul` e o recorte se dissolve no bloco. Por isso Tom=Azul usa
`cor/marca/azul-profundo` `#0E4F8A`. E `cor/fundo/superficie` `#141C26` é a mesma cor do
Tom=Tinta: **nunca usar como fundo de uma seção que contenha cards Tinta.**

A posição do slot e do numeral **não** pode ser sobrescrita na instância (o Figma trava
relative-transform em filho de instância) — por isso vive na variante. Na instância só se
define o fill de imagem (`scaleMode FIT`) e se oculta "Instrução".

### Card de Produto — COMPONENT `30:2`, 282×224

- Props: Nome (TEXT), Descrição (TEXT), Dado (TEXT), Placeholder (BOOLEAN)
- Grade de 4 colunas.

**BLOQUEIO DE PUBLICAÇÃO:** o nó "Amostra" é placeholder explícito (hachura diagonal +
borda tracejada). **Não usar imagem de IA nem banco de imagem** — o site representa produto
real de empresa real e textura sintética ali é deturpação. Quando as fotos reais chegarem do
cliente: as quatro no mesmo registro macro, inclusive o fardo (close da fibra prensada, não o
fardo inteiro de longe). Aplicar com `scaleMode FILL` e desligar a prop Placeholder.

### Header — COMPONENT `30:41`, 1440×80

Altura ligada a `altura/header`. Indicador amarelo marca seção ativa via scrollspy.
O CTA usa **Secundário** de propósito: o amarelo é do CTA primário do hero, pra não haver
dois focos na mesma dobra. Em mobile a nav colapsa no `Ícone/menu`.

### Rodapé — COMPONENT `31:2`, 1440×358

Rodapé + bloco de contato. **Sem formulário**, por decisão do cliente: e-mail direto
(`mailto:contato@usicoco.com.br`) e WhatsApp (`wa.me/5585989296683`, nova aba).
Botão de e-mail = Secundário, de WhatsApp = WhatsApp.

### Ícones — 8 COMPONENT, 24×24, traço 2px, cor por override de stroke

`Ícone/seta-direita` 24:6 · `seta-baixo` 24:10 · `email` 24:15 · `whatsapp` 24:20 ·
`check` 24:24 · `menu` 24:28 · `fechar` 24:32 · `engrenagem` 24:37

Sem estilos de pintura (0) e sem estilos de grade (0): cor vem de variável, grade vem de
`largura/conteudo` 1200 + `espaco/*`.

## 7. Tela — Telas/Home, frame "Home" `35:3`

1440×6026, auto-layout VERTICAL, gap 0, pad 0.

| Seção    | Tipo     | Tamanho   | y    | Conteúdo                                                                       |
| -------- | -------- | --------- | ---- | ------------------------------------------------------------------------------ |
| Header   | INSTANCE | 1440×80   | 0    | Marca · Navegação · CTA                                                        |
| Hero     | FRAME    | 1440×800  | 80   | Conteúdo · Visual                                                              |
| Sobre    | FRAME    | 1440×726  | 880  | Editorial · Fatos                                                              |
| A Linha  | FRAME    | 1440×2544 | 1606 | Cabeçalho + 4 instâncias                                                       |
| Produtos | FRAME    | 1440×782  | 4150 | Cabeçalho · Grade (4 col)                                                      |
| Contato  | FRAME    | 1440×736  | 4932 | Régua · CONTATO · "Fale com quem fabrica" · texto · Canais (e-mail Secundário + WhatsApp) · FORTALEZA · CEARÁ |
| Rodapé   | INSTANCE | 1440×358  | 5668 | Topo · Divisor · Legal                                                         |

**A Linha — as 4 instâncias:**

| Etapa | Máquina                 | Tom   | Posição  |
| ----- | ----------------------- | ----- | -------- |
| 01    | Desfibrador de Cascas   | Azul  | Esquerda |
| 02    | Classificador de Fibras | Tinta | Direita  |
| 03    | Peneira Rotativa        | Azul  | Esquerda |
| 04    | Prensa Enfardadeira     | Tinta | Direita  |

As 4 com foto aplicada (`scaleMode FIT`, `imageHash` presente), Sombra/Máquina no slot,
"Instrução" oculta.

**Lembrete de conteúdo:** A Linha = as 4 máquinas (`content/maquinas.ts`).
Produtos = os 4 materiais que saem do processo (`content/produtos.ts`).
São coisas diferentes, não misturar.

## 8. Breakpoint 375 (mobile) — frame `Home · 375` `66:189`, 375×7748

Gutter `espaco/4` (16px) em todas as seções; largura de conteúdo `largura/conteudo-mobile` 343.
Nenhum token de cor foi alterado, nenhum valor hardcoded: gaps são `espaco/5`/`6`/`8`, alvo de
toque é `alvo/minimo`, altura de header é `altura/header`.

### Componentes novos (3)

**Card de Máquina · Compacto** — COMPONENT_SET `65:114`, 4 variantes, 343×472 base
- Tom: Azul | Tinta · Posição: Esquerda | Direita
- Props: Título, Descrição, Numeral — **mesma API do desktop**
- Mídia 343×260 em cima, Conteúdo empilhado embaixo, gap `espaco/5`
- Foto 280×300, sangra 48px para um lado (conforme Posição) e 20px acima/abaixo
- Numeral 96px, contorno **2px**, ancorado embaixo no lado oposto ao sangramento

É **conjunto separado, não uma propriedade `Formato`** no `28:118`. Acrescentar a propriedade
obrigaria o Figma a renomear as 8 variantes existentes, que têm 4 instâncias vivas no desktop
congelado. A separação é reversível: quando o desktop descongelar, os dois conjuntos se fundem
numa propriedade `Formato`. Está registrado na descrição do componente.

Tom Amarelo e Verde **não** foram recriados no compacto — eram tons proibidos em A Linha, e
recriá-los só repetiria a armadilha.

**Header · Mobile** — COMPONENT `65:116`, 375×80
**Rodapé · Mobile** — COMPONENT `65:154`, 375×555

### O que muda por seção

| Seção | Altura | Mudança |
| --- | --- | --- |
| Header | 80 | Nav de 5 links + CTA ORÇAMENTO saem; entra `Ícone/menu` 24:28 em alvo de toque 44×44. Sem indicador amarelo no header fechado. |
| Hero | 1103 | Empilha (Conteúdo, depois visual). Título Display/XL → **Display/L**. 2 CTAs empilhados em largura total. Régua de prova perde os separadores verticais e vira 3 linhas. Visual 375×360 full-bleed, foto 320×392. |
| Sobre | 1174 | Editorial deixa de ser 2 colunas e empilha (Título+Selo, depois Texto). Fatos deixa de ser 3 colunas e vira lista vertical, gap `espaco/6`. Corpo/Grande mantido no 1º parágrafo. |
| A Linha | 2740 | 4 instâncias do Compacto, alternância igual ao desktop (01 Azul/Esq · 02 Tinta/Dir · 03 Azul/Esq · 04 Tinta/Dir). Alturas 499/537/526/472 (card hug). Fotos do desktop, `scaleMode FIT`, Sombra/Máquina no slot, "Instrução" oculta. |
| Produtos | 1476 | Grade 4 → **1 coluna**, gap `espaco/5`, cards 343×246. Fundo da seção vai para `cor/fundo/base`. |
| Contato | 620 | Título Display/XL → **Display/L**. 2 botões empilhados em largura total: e-mail Secundário (outline) + WhatsApp. |
| Rodapé | 555 | Topo deixa de ser 3 colunas e empilha (Marca, Navegação, Contato), gap `espaco/6`. Botões em largura total. |

### Decisões de mobile com motivo

- **Fundo de A Linha é `cor/fundo/base` de propósito.** Tom=Tinta é `cor/fundo/superficie`;
  superficie sobre superficie sumiria. **Não trocar.**
- **Fundo de Produtos trocado para `cor/fundo/base`.** No desktop a seção e o Card de Produto
  são os dois `cor/fundo/superficie` — card e fundo da mesma cor. Em 4 colunas passa; empilhado
  em 1 coluna vira bloco único sem separação. No mobile os cards continuam `superficie` e leem
  como elevados. Melhora o caso pior de contraste (5.47:1 contra 4.95:1).
- **Produtos em 1 coluna, não 2.** A 2-up cada card fica com 165px e não carrega Titulo/H3
  (20px) + descrição + rótulo de dado: o nome quebra em 3 linhas. Custo aceito: seção de 1476px.
- **Display/XL → Display/L** em Hero e Contato: 64px estoura 343 (uma palavra por linha).
- **Quebras de linha manuais removidas** do hero e do H2 do Sobre — o `\n` fixo do desktop
  quebrava em lugar errado no mobile. Agora reflui.
- **Numeral com contorno 2px, não 3px:** a 96px um traço de 3px fecha as contraformas do 0 e do 8.
- **Sangramento vira vertical + um lado:** em 375 não existe área lateral para sangrar dos dois.
- **Painel de menu aberto não foi desenhado** — é estado de navegação, não layout de página.
  O header fechado está pronto.

Swatches de Produtos continuam placeholder explícito no mobile. Nenhuma imagem de IA.

## 9. Pendências e divergências

1. **Diferenciais: CORTADA** (decisão do cliente, 2026-12-02). Não existe no Figma em nenhum
   dos dois breakpoints e não será desenhada. O componente `Card` (`32:11`) fica na biblioteca
   sem instâncias. **Pendência de código:** o README lista Diferenciais como seção e
   `src/content/site.ts` ainda tem o conteúdo dela — precisa ser alinhado por quem mexe no
   código, senão fica conteúdo órfão.
2. **Swatches de Produtos:** placeholder até chegarem as fotos macro reais do cliente.
   Bloqueio de publicação, não polimento.
3. ~~Divergência do botão de e-mail.~~ **RESOLVIDA em 2026-12-02.** A seção Contato do desktop
   usava Primário enquanto o Rodapé e a descrição do componente usavam Secundário. Decisão do
   cliente: **e-mail é sempre Secundário** (ver regra na seção 6, Botão). Corrigido nas duas
   telas — instância `53:135` no desktop e `67:393` no mobile. O desktop foi destravado só para
   esta mudança, a pedido do cliente; o resto do 1440 segue congelado.
4. ~~Produtos card-sobre-fundo-da-mesma-cor no desktop.~~ **DECIDIDA em 2026-12-02:** o ajuste
   de fundo (`cor/fundo/superficie` → `cor/fundo/base`) **fica só no mobile**. No desktop, em 4
   colunas, card e fundo da mesma cor passam, e o 1440 não muda. Não "corrigir" o desktop depois
   achando que é esquecimento — é decisão.
5. **Artefato de captura, não defeito:** em alguns screenshots o texto em Space Grotesk aparece
   acinzentado. O nó foi conferido — fill `#F2F4F7` ligado a `cor/texto/primario`, opacity 1, sem
   efeito, ancestrais todos em opacity 1, idêntico ao nó equivalente do desktop. É rasterização
   da fonte variável na captura. Nada a corrigir no arquivo.
