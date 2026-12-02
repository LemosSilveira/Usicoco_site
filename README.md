# Usicoco_site

Site institucional da Usicoco — máquinas para o beneficiamento da fibra e do pó de coco.

## Stack

Vite + React + TypeScript (strict). Single-page com navegação por âncoras, sem router.

**As 5 seções da página**, nesta ordem: Hero · Sobre · A Linha · Produtos · Contato.
Diferenciais foi cortada do escopo pelo cliente em 02/12/2026 — não existe no design
aprovado e não deve ser reintroduzida sem nova decisão.

O design system ("Linha Noturna") vive em `src/styles/tokens.css`, extraído do Figma.
A spec completa das telas está em [`docs/handoff-design.md`](docs/handoff-design.md) —
é a fonte de verdade; consultar antes de inventar qualquer valor visual.

## Comandos

```bash
npm install
npm run dev           # servidor de desenvolvimento (http://localhost:5173)
npm run build         # typecheck + build de produção em dist/
npm run preview       # serve o build de produção
npm run typecheck     # só o TypeScript
npm run lint          # ESLint
npm run format        # Prettier --write
npm run images        # regera os .webp a partir dos PNGs em src/assets/fotos
```

## Estrutura

```
src/
  components/layout/   Header, Footer, Container, Section
  components/ui/       Button, Card (genéricos)
  sections/            Hero, Sobre, Linha, MaquinaCard, Produtos, ProdutoCard, Contato
  content/             conteúdo tipado (maquinas.ts, produtos.ts, site.ts) — sem CMS
  types/               modelos de dados (maquina.ts, produto.ts)
  hooks/               useScrollSpy
  utils/               helpers (formatarEtapa)
  assets/              fotos (.png fonte + .webp otimizado) e logos
  styles/base.css      reset e acessibilidade — sem decisões visuais ainda
```

Alias `@/` aponta para `src/`.

## Estado atual

**Fase 1 (fundação) concluída:** estrutura, dados e semântica funcionando, sem estilo visual.

Pendente da Fase 2, após o handoff de design: escolha entre CSS Modules e Tailwind, tokens de
cor e tipografia, estilo dos componentes, responsividade e animações.

**Linha vs. Produtos** — são coisas diferentes, não misturar:

- **A Linha** (`content/maquinas.ts`) = as 4 **máquinas**, em sequência de processo 01 → 04.
- **Produtos** (`content/produtos.ts`) = os 4 **materiais** que saem do processo (pó, fibra,
  pó peneirado, fardo). Texto vindo direto do briefing do cliente — não reescrever.

Os textos em `src/content/site.ts` (hero, sobre) são placeholder institucional.
Os nomes das máquinas, o conteúdo de Produtos e os dados de contato são reais.

## Decisões do cliente

- **Contato:** sem formulário com backend e sem serviço terceiro. O contato é por e-mail
  (`contato@usicoco.com.br`) e WhatsApp (`https://wa.me/5585989296683`) diretos. Se a Fase 2
  trouxer um formulário visual, os campos são só aparência — o CTA abre esses mesmos links.
- **Deploy: Vercel.** Ainda não configurado — entra quando o site estiver pronto para publicar.
  Não configurar GitHub Pages nem Netlify.
