import './Selo.css'

export type SeloTom = 'sustentavel' | 'tecnico' | 'etapa'

export interface SeloProps {
  children: string
  /**
   * sustentavel = verde, só no eixo de sustentabilidade
   * tecnico = azul, dado de operação
   * etapa = amarelo, numeração da linha
   */
  tom?: SeloTom
  className?: string
}

/** Selo de apoio em monoespaçada. Nunca mais de um por bloco. */
export function Selo({ children, tom = 'sustentavel', className }: SeloProps) {
  return (
    <span className={['selo', `selo--${tom}`, className].filter(Boolean).join(' ')}>
      <span className="selo__ponto" aria-hidden="true" />
      {children}
    </span>
  )
}
