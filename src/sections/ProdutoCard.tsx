import { Card } from '@/components/ui/Card'
import type { Produto } from '@/types/produto'

export interface ProdutoCardProps {
  produto: Produto
}

export function ProdutoCard({ produto }: ProdutoCardProps) {
  return (
    <Card
      className="produto-card"
      titulo={produto.nome}
      media={
        <img
          className="produto-card__imagem"
          src={produto.imagem}
          alt={produto.imagemAlt}
          loading="lazy"
          decoding="async"
        />
      }
    >
      <p className="produto-card__resumo">{produto.resumo}</p>
      <p className="produto-card__descricao">{produto.descricao}</p>

      <ul className="produto-card__destaques">
        {produto.destaques.map((destaque) => (
          <li key={destaque}>{destaque}</li>
        ))}
      </ul>
    </Card>
  )
}
