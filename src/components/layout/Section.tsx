import type { ReactNode } from 'react'
import { Container } from './Container'

export interface SectionProps {
  /** id da seção — alvo da âncora do menu e do scrollspy */
  id: string
  titulo?: string
  /** h1 só no Hero; as demais seções usam h2 */
  headingLevel?: 'h1' | 'h2'
  children: ReactNode
  className?: string
}

/**
 * Casca semântica de uma seção da página: <section> com título acessível
 * ligado via aria-labelledby. Sem estilo final ainda.
 */
export function Section({ id, titulo, headingLevel = 'h2', children, className }: SectionProps) {
  const Heading = headingLevel
  const headingId = `${id}-titulo`

  return (
    <section
      id={id}
      className={['section', className].filter(Boolean).join(' ')}
      aria-labelledby={titulo ? headingId : undefined}
    >
      <Container>
        {titulo && <Heading id={headingId}>{titulo}</Heading>}
        {children}
      </Container>
    </section>
  )
}
