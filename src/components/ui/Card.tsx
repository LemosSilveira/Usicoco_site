import type { ReactNode } from 'react'

export interface CardProps {
  /** Slot de mídia (imagem do produto, ícone etc.) */
  media?: ReactNode
  /** Slot acima do título (número da etapa, label de categoria...) */
  eyebrow?: ReactNode
  titulo?: string
  children: ReactNode
  /** Nível do título dentro do card, conforme a hierarquia da seção */
  headingLevel?: 'h3' | 'h4'
  className?: string
}

/**
 * Card genérico (máquina, produto, diferencial...). Só estrutura e slots.
 * O estilo entra na Fase 2, com os tokens da Vitral.
 */
export function Card({
  media,
  eyebrow,
  titulo,
  children,
  headingLevel = 'h3',
  className,
}: CardProps) {
  const Heading = headingLevel

  return (
    <article className={['card', className].filter(Boolean).join(' ')}>
      {media && <div className="card__media">{media}</div>}
      <div className="card__body">
        {eyebrow && <div className="card__eyebrow">{eyebrow}</div>}
        {titulo && <Heading className="card__titulo">{titulo}</Heading>}
        {children}
      </div>
    </article>
  )
}
