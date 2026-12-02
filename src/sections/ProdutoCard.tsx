import type { Produto } from '@/types/produto'
import { formatarEtapa } from '@/utils/etapa'
import './ProdutoCard.css'

export interface ProdutoCardProps {
  produto: Produto
}

/**
 * Card de um produto — COMPONENT 30:2 do Figma.
 *
 * O swatch de 48x48 usa foto gerada por IA (decisão explícita do cliente em
 * 2026-12-02, contra a recomendação da Vitral — ver content/produtos.ts).
 * Provisório até o cliente enviar a macro real do material.
 */
export function ProdutoCard({ produto }: ProdutoCardProps) {
  return (
    <article className="produto-card">
      <img
        className="produto-card__amostra"
        src={produto.imagem}
        alt={produto.imagemAlt}
        loading="lazy"
        decoding="async"
      />

      <h3 className="produto-card__titulo tipo-h3">{produto.nome}</h3>

      <p className="produto-card__descricao tipo-corpo-pequeno">{produto.descricao}</p>

      <p className="produto-card__dado tipo-label-mono-pequeno">
        Saída da etapa {formatarEtapa(produto.etapa)}
      </p>
    </article>
  )
}
