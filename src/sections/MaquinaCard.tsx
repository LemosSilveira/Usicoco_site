import { Icone } from '@/components/ui/Icone'
import { Selo } from '@/components/ui/Selo'
import type { Maquina } from '@/types/maquina'
import { formatarEtapa } from '@/utils/etapa'
import './MaquinaCard.css'

export interface MaquinaCardProps {
  maquina: Maquina
  /** total de etapas da linha, para o rótulo "ETAPA 0X / 0Y" */
  totalEtapas: number
}

/**
 * Card de uma máquina da Linha — COMPONENT_SET 28:118 do Figma.
 *
 * Tom e posição são derivados da etapa, não configuráveis livremente: etapas
 * ímpares são Azul/Esquerda, pares são Tinta/Direita (alternância que desenha
 * a diagonal do design). Amarelo e Verde existem como variante no Figma mas
 * NUNCA devem aparecer aqui — ver tokens.css.
 */
export function MaquinaCard({ maquina, totalEtapas }: MaquinaCardProps) {
  const impar = maquina.etapa % 2 !== 0
  const paridade = impar ? 'impar' : 'par'
  const etapaFormatada = formatarEtapa(maquina.etapa)

  return (
    <article className={`maquina-card maquina-card--${paridade}`}>
      <div className="maquina-card__midia">
        {/* numeral vazado: puramente decorativo, a info já está no Selo abaixo */}
        <p className="maquina-card__numeral tipo-numeral-etapa" aria-hidden="true">
          {etapaFormatada}
        </p>
        <img
          className="maquina-card__foto"
          src={maquina.imagem}
          alt={maquina.imagemAlt}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="maquina-card__conteudo">
        <Selo tom="etapa">{`Etapa ${etapaFormatada} / ${formatarEtapa(totalEtapas)}`}</Selo>

        <h3 className="maquina-card__titulo tipo-h2">{maquina.nome}</h3>

        <p className="maquina-card__descricao tipo-corpo-base">{maquina.descricao}</p>

        <ul className="maquina-card__saida">
          {maquina.saida.map((item) => (
            <li key={item} className="maquina-card__saida-item tipo-label-mono-pequeno">
              <Icone nome="check" className="maquina-card__saida-icone" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
