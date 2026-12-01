import { Card } from '@/components/ui/Card'
import type { Produto } from '@/types/produto'
import { formatarEtapa } from '@/utils/etapa'

export interface ProdutoCardProps {
  produto: Produto
}

/**
 * Card de um produto — o material que sai do processo.
 * Sem foto por enquanto: os assets atuais são das máquinas, não dos produtos.
 */
export function ProdutoCard({ produto }: ProdutoCardProps) {
  return (
    <Card
      className="produto-card"
      titulo={produto.nome}
      eyebrow={
        <span className="produto-card__etapa">
          <span className="sr-only">Etapa </span>
          {formatarEtapa(produto.etapa)}
        </span>
      }
    >
      <p className="produto-card__descricao">{produto.descricao}</p>
    </Card>
  )
}
