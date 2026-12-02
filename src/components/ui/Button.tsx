import type { ReactNode } from 'react'
import './Button.css'

export type ButtonVariant = 'primario' | 'secundario' | 'whatsapp'

export interface ButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  /** Se informado, renderiza um <a> (usado nos CTAs de âncora) */
  href?: string
  /** Abre o link em nova aba (WhatsApp e outros destinos externos) */
  external?: boolean
  type?: 'button' | 'submit'
  onClick?: () => void
  className?: string
}

/**
 * Botão genérico: só estrutura, props e semântica (<a> vs <button>).
 * O estilo das variantes entra na Fase 2, com os tokens da Vitral.
 */
export function Button({
  children,
  variant = 'primario',
  href,
  external = false,
  type = 'button',
  onClick,
  className,
}: ButtonProps) {
  const classes = ['button', `button--${variant}`, className].filter(Boolean).join(' ')

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type={type} onClick={onClick}>
      {children}
    </button>
  )
}
