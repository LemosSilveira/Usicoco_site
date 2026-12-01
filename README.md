# Usicoco_site

Site institucional da Usicoco — máquinas para o beneficiamento da fibra e do pó de coco.

## Stack

Vite + React + TypeScript (strict). Single-page com navegação por âncoras, sem router.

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
  sections/            Hero, Sobre, Produtos, ProdutoCard, Diferenciais, Contato
  content/             conteúdo tipado (produtos.ts, site.ts) — sem CMS
  types/               modelos de dados
  hooks/               useScrollSpy
  assets/              fotos (.png fonte + .webp otimizado) e logos
  styles/base.css      reset e acessibilidade — sem decisões visuais ainda
```

Alias `@/` aponta para `src/`.

## Estado atual

**Fase 1 (fundação) concluída:** estrutura, dados e semântica funcionando, sem estilo visual.

Pendente da Fase 2, após o handoff de design: escolha entre CSS Modules e Tailwind, tokens de
cor e tipografia, estilo dos componentes, responsividade e animações.

Os textos em `src/content/` são placeholder institucional — exceto os nomes dos 4 produtos e os
dados de contato, que são reais.

## Decisões do cliente

- **Contato:** sem formulário com backend e sem serviço terceiro. O contato é por e-mail
  (`contato@usicoco.com.br`) e WhatsApp (`https://wa.me/5585983296683`) diretos. Se a Fase 2
  trouxer um formulário visual, os campos são só aparência — o CTA abre esses mesmos links.
- **Deploy: Vercel.** Ainda não configurado — entra quando o site estiver pronto para publicar.
  Não configurar GitHub Pages nem Netlify.
