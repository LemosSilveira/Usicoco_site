import type { ReactNode } from 'react'
import './Container.css'

export interface ContainerProps {
  children: ReactNode
  className?: string
}

/** Faixa de conteúdo: largura máxima e respiro lateral do grid do Figma. */
export function Container({ children, className }: ContainerProps) {
  return <div className={['container', className].filter(Boolean).join(' ')}>{children}</div>
}
