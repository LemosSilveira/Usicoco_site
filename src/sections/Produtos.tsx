import { Section } from '@/components/layout/Section'
import { produtos } from '@/content/produtos'
import { ProdutoCard } from './ProdutoCard'

/**
 * Produtos: os 4 materiais que saem do processo, em grade.
 * As máquinas que os produzem estão na seção Linha.
 */
export function Produtos() {
  return (
    <Section id="produtos" titulo="Produtos" className="produtos">
      <p className="produtos__intro">O que sai de cada etapa da linha.</p>

      <ul className="produtos__grade">
        {produtos.map((produto) => (
          <li key={produto.id}>
            <ProdutoCard produto={produto} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
