import { Section } from '@/components/layout/Section'
import { produtos } from '@/content/produtos'
import { ProdutoCard } from './ProdutoCard'

export function Produtos() {
  return (
    <Section id="produtos" titulo="Produtos" className="produtos">
      <p className="produtos__intro">
        Equipamentos para cada etapa do beneficiamento da casca do coco.
      </p>

      <ul className="produtos__lista">
        {produtos.map((produto) => (
          <li key={produto.id}>
            <ProdutoCard produto={produto} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
