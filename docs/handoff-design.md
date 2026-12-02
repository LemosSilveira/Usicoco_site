# Handoff de Design — USICOCO, desktop 1440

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

**Totais:** 88 variáveis em 6 coleções · 11 estilos de texto · 2 estilos de efeito ·
15 componentes publicáveis · Home 1440×6026 com 5 seções + header e rodapé.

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

## 3. Tipografia — coleção "Tipografia", modo "Valor" (13)

| Token                                                                   | Valor                                            | Escopo      |
| ----------------------------------------------------------------------- | ------------------------------------------------ | ----------- |
| fonte/display                                                           | "Space Grotesk"                                  | FONT_FAMILY |
| fonte/corpo                                                             | "Inter"                                          | FONT_FAMILY |
| fonte/mono                                                              | "IBM Plex Mono"                                  | FONT_FAMILY |
| tamanho-fonte/3xl · 2xl · xl · lg · md · base · sm · xs · 2xs · numeral | 64 · 48 · 32 · 20 · 18 · 16 · 14 · 12 · 10 · 230 | FONT_SIZE   |

### Estilos de texto (11)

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

**Numeral/Etapa:** 230px vem do token `tamanho-fonte/numeral`, não hardcoded.
Sobrescrever `fontSize` direto no nó desacopla o estilo de texto — já aconteceu uma vez.
Mexer no token, não no nó.

## 4. Espaçamento, raio, tamanho

**Espaçamento (14)** [WIDTH_HEIGHT, GAP]
`espaco/0` 0 · 1 4 · 2 8 · 3 12 · 4 16 · 5 24 · 6 32 · 7 40 · 8 48 · 9 64 · 10 80 · 11 96 · 12 128 · 13 160

**Raio (2)** [CORNER_RADIUS]
`raio/0` 0 · `raio/completo` 999
Linguagem visual é de canto reto. `raio/completo` só em pill (Selo, ponto do Selo).

**Tamanho (4)** [WIDTH_HEIGHT]
`largura/conteudo` 1200 · `largura/texto` 680 · `altura/header` 80 · `alvo/minimo` 44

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

## 6. Componentes (15: 4 conjuntos + 3 avulsos + 8 ícones)

### Botão — COMPONENT_SET `25:20`, 9 variantes

- Variante: Primário | Secundário | WhatsApp
- Estado: Padrao | Hover | Foco
- Props: Rótulo (TEXT)

Primário = amarelo, **só uma vez por seção**. Secundário = outline, apoio.
WhatsApp = azul, exclusivo do contato. Altura mínima 44px via `alvo/minimo`.
Em código: `<Button variant="primario|secundario|whatsapp">`.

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
| Contato  | FRAME    | 1440×736  | 4932 | Régua · CONTATO · "Fale com quem fabrica" · texto · Canais · FORTALEZA · CEARÁ |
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

## 8. Pendências

1. **Diferenciais não existe na tela.** Busca por `/diferenc/i` na página Telas/Home: zero
   resultados. O componente Card (`32:11`) está pronto e descrito como "usado em
   Diferenciais", mas tem 0 instâncias. O README lista Diferenciais como seção e
   `src/content/site.ts` tem o conteúdo. Ou a seção foi cortada do escopo e o Card sobra, ou
   falta desenhar — **precisa de decisão do cliente**. Se for pra desenhar, é trabalho de
   desktop, não de mobile.
2. **Swatches de Produtos:** placeholder até chegarem as fotos macro reais do cliente.
   Bloqueio de publicação, não polimento.
3. **Mobile 375:** em andamento.
