import type { CSSProperties } from 'react'
import { Container } from '@/components/layout/Container'
import { maquinas } from '@/content/maquinas'
import { usePinnedHorizontalScroll } from '@/hooks/usePinnedHorizontalScroll'
import { MaquinaCard } from './MaquinaCard'
import './Linha.css'

/**
 * A Linha: as 4 máquinas, em slide horizontal "preso" (pinned scroll) —
 * decisão de prioridade máxima do cliente. Em mobile e com
 * `prefers-reduced-motion: reduce`, `usePinnedHorizontalScroll` desativa o
 * efeito e os 4 cards caem para uma lista vertical normal (ver Linha.css).
 */
export function Linha() {
  const { wrapperRef, trilhoRef, translateX, ativo } = usePinnedHorizontalScroll()

  return (
    <section id="linha" className="section linha" aria-labelledby="linha-titulo">
      <Container>
        <header className="linha__cabecalho">
          <p className="linha__eyebrow tipo-label-mono">A linha de produção</p>
          <h2 id="linha-titulo" className="linha__titulo tipo-display-l">
            Quatro máquinas, uma sequência
          </h2>
          <p className="linha__intro tipo-corpo-grande">
            Cada etapa recebe o material da anterior e entrega a matéria-prima pronta para a
            seguinte. É possível montar a linha inteira ou começar por uma etapa.
          </p>
        </header>
      </Container>

      <div
        ref={wrapperRef}
        className="linha__pin-wrapper"
        style={{ '--paineis': maquinas.length } as CSSProperties}
        data-ativo={ativo}
      >
        <div className="linha__pin-sticky">
          <ul
            ref={trilhoRef}
            className="linha__trilho"
            style={ativo ? { transform: `translate3d(${translateX}px, 0, 0)` } : undefined}
          >
            {maquinas.map((maquina) => (
              <li key={maquina.id} className="linha__painel">
                <Container>
                  <MaquinaCard maquina={maquina} totalEtapas={maquinas.length} />
                </Container>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
