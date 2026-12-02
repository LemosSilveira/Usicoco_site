import { useScrollProgress } from '@/hooks/useScrollProgress'
import './BarraProgresso.css'

/**
 * Indicador fixo na lateral direita do quanto da página já foi rolado.
 * Decorativo: não representa um valor que precise ser lido por tecnologia
 * assistiva (a navegação por âncora já cumpre esse papel).
 */
export function BarraProgresso() {
  const progresso = useScrollProgress()

  return (
    <div className="barra-progresso" aria-hidden="true">
      <div
        className="barra-progresso__preenchimento"
        style={{ '--progresso': progresso } as React.CSSProperties}
      />
    </div>
  )
}
