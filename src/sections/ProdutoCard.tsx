import type { Produto } from '@/types/produto'
import { formatarEtapa } from '@/utils/etapa'
import './ProdutoCard.css'

export interface ProdutoCardProps {
  produto: Produto
}

/**
 * Card de um produto — COMPONENT 30:2 do Figma.
 *
 * O swatch de 48x48 é placeholder explícito (hachura + borda tracejada) até
 * chegar a foto macro real do material, enviada pelo cliente. Bloqueio de
 * publicação, não detalhe de polimento — nunca trocar por imagem gerada por
 * IA ou de banco.
 */
export function ProdutoCard({ produto }: ProdutoCardProps) {
  return (
    <article className="produto-card">
      <div className="produto-card__amostra" aria-hidden="true" />
      <p className="produto-card__amostra-legenda tipo-label-mono-pequeno">
        Placeholder · foto do material
      </p>

      <h3 className="produto-card__titulo tipo-h3">{produto.nome}</h3>

      <p className="produto-card__descricao tipo-corpo-pequeno">{produto.descricao}</p>

      <p className="produto-card__dado tipo-label-mono-pequeno">
        Saída da etapa {formatarEtapa(produto.etapa)}
      </p>
    </article>
  )
}
