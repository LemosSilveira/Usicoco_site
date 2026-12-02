import { Container } from '@/components/layout/Container'
import { produtos } from '@/content/produtos'
import { ProdutoCard } from './ProdutoCard'
import './Produtos.css'

/**
 * Produtos: os 4 materiais que saem do processo, em grade.
 * As máquinas que os produzem estão na seção Linha.
 */
export function Produtos() {
  return (
    <section id="produtos" className="section produtos" aria-labelledby="produtos-titulo">
      <Container>
        <header className="produtos__cabecalho">
          <p className="produtos__eyebrow tipo-label-mono">Produtos gerados</p>
          <h2 id="produtos-titulo" className="produtos__titulo tipo-display-l">
            O que sai da linha
          </h2>
          <p className="produtos__intro tipo-corpo-grande">
            Quatro produtos a partir de um material que, sem a linha, seria descarte.
          </p>
        </header>

        <ul className="produtos__grade">
          {produtos.map((produto) => (
            <li key={produto.id}>
              <ProdutoCard produto={produto} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
