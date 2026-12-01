import { Section } from '@/components/layout/Section'
import { maquinas } from '@/content/maquinas'
import { MaquinaCard } from './MaquinaCard'

/**
 * A Linha: as 4 máquinas na sequência do processo (01 → 04).
 * Os materiais que saem dessas etapas estão na seção Produtos.
 */
export function Linha() {
  return (
    <Section id="linha" titulo="A Linha" className="linha">
      <p className="linha__intro">
        Quatro equipamentos, na ordem do processo — da casca seca ao fardo de fibra.
      </p>

      <ol className="linha__lista">
        {maquinas.map((maquina) => (
          <li key={maquina.id}>
            <MaquinaCard maquina={maquina} />
          </li>
        ))}
      </ol>
    </Section>
  )
}
