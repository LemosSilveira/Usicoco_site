import { useLarguraScrollbar } from '@/hooks/useLarguraScrollbar'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import './BarraProgresso.css'

/**
 * Indicador fixo na lateral direita do quanto da página já foi rolado.
 * Decorativo: não representa um valor que precise ser lido por tecnologia
 * assistiva (a navegação por âncora já cumpre esse papel).
 *
 * `right` soma a largura real da scrollbar nativa — sem isso, em navegadores
 * com scrollbar clássica (não overlay) a barra fica escondida atrás dela.
 * Ver useLarguraScrollbar.
 */
export function BarraProgresso() {
  const progresso = useScrollProgress()
  const larguraScrollbar = useLarguraScrollbar()

  return (
    <div className="barra-progresso" style={{ right: `${larguraScrollbar}px` }} aria-hidden="true">
      <div
        className="barra-progresso__preenchimento"
        style={{ '--progresso': progresso } as React.CSSProperties}
      />
    </div>
  )
}
