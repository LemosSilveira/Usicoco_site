import type { ReactNode } from 'react'

export interface CardProps {
  /** Slot de mídia (imagem do produto, ícone etc.) */
  media?: ReactNode
  titulo?: string
  children: ReactNode
  /** Nível do título dentro do card, conforme a hierarquia da seção */
  headingLevel?: 'h3' | 'h4'
  className?: string
}

/**
 * Card genérico (produto, diferencial...). Só estrutura e slots.
 * O estilo entra na Fase 2, com os tokens da Vitral.
 */
export function Card({ media, titulo, children, headingLevel = 'h3', className }: CardProps) {
  const Heading = headingLevel

  return (
    <article className={['card', className].filter(Boolean).join(' ')}>
      {media && <div className="card__media">{media}</div>}
      <div className="card__body">
        {titulo && <Heading className="card__titulo">{titulo}</Heading>}
        {children}
      </div>
    </article>
  )
}
