import type { ReactNode } from 'react'

export interface ContainerProps {
  children: ReactNode
  className?: string
}

/**
 * Wrapper de largura máxima / respiro horizontal.
 * Sem estilo final ainda — o visual entra na Fase 2, após o handoff da Vitral.
 */
export function Container({ children, className }: ContainerProps) {
  return <div className={['container', className].filter(Boolean).join(' ')}>{children}</div>
}
