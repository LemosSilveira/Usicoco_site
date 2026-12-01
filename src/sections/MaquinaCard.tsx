import { Card } from '@/components/ui/Card'
import type { Maquina } from '@/types/maquina'
import { formatarEtapa } from '@/utils/etapa'

export interface MaquinaCardProps {
  maquina: Maquina
}

/**
 * Card de uma máquina da Linha, com o número da etapa (01 → 04).
 *
 * O layout alternado (imagem à esquerda / à direita) vem na Fase 2, com o
 * design da Vitral. A estrutura já entrega o que ela precisa para fazer isso
 * só com CSS: a classe modificadora `maquina-card--par` / `--impar`, sem
 * precisar mexer neste componente.
 */
export function MaquinaCard({ maquina }: MaquinaCardProps) {
  const paridade = maquina.etapa % 2 === 0 ? 'par' : 'impar'

  return (
    <Card
      className={`maquina-card maquina-card--${paridade}`}
      titulo={maquina.nome}
      eyebrow={
        <span className="maquina-card__etapa">
          <span className="sr-only">Etapa </span>
          {formatarEtapa(maquina.etapa)}
        </span>
      }
      media={
        <img
          className="maquina-card__imagem"
          src={maquina.imagem}
          alt={maquina.imagemAlt}
          loading="lazy"
          decoding="async"
        />
      }
    >
      <p className="maquina-card__descricao">{maquina.descricao}</p>
    </Card>
  )
}
