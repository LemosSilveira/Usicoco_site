import { useEffect, useState } from 'react'

/** Altura do header fixo, lida do token `--altura-header` (ver styles/tokens.css). */
function lerAlturaHeader(): number {
  const valor = getComputedStyle(document.documentElement).getPropertyValue('--altura-header')
  const px = Number.parseFloat(valor)
  return Number.isFinite(px) ? px : 80
}

/**
 * Observa as <section> cujos ids forem passados e devolve o id da seção
 * atualmente em foco, para destacar o item ativo da navegação.
 *
 * Usa posição de scroll em vez de IntersectionObserver porque a faixa de
 * interseção falha em dois casos reais: seções mais curtas que a faixa (nunca
 * ativam) e a última seção da página (quando não há scroll suficiente para
 * levá-la até a faixa). Aqui a seção ativa é a última cujo topo já passou da
 * linha de leitura, com o fim da página sempre ativando a última seção.
 *
 * @param ids ids das seções, na ordem da página (precisa ser estável entre renders)
 * @param offset distância do topo da viewport que conta como "linha de leitura".
 *               Por padrão lê o token `--altura-header`, de forma que o
 *               scrollspy e o `scroll-margin-top` das âncoras nunca divirjam —
 *               inclusive se o token mudar por breakpoint.
 */
export function useScrollSpy(ids: string[], offset?: number): string {
  const [activeId, setActiveId] = useState<string>(ids[0] ?? '')

  useEffect(() => {
    let frame = 0

    const calcular = () => {
      frame = 0

      const elementos = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null)

      if (elementos.length === 0) return

      // Fim da página: a última seção é sempre a ativa, mesmo que curta demais
      const fimDaPagina =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2

      if (fimDaPagina) {
        setActiveId(elementos[elementos.length - 1].id)
        return
      }

      const linhaDeLeitura = window.scrollY + (offset ?? lerAlturaHeader())
      let atual = elementos[0].id

      for (const el of elementos) {
        const topo = el.getBoundingClientRect().top + window.scrollY
        if (topo - 1 <= linhaDeLeitura) {
          atual = el.id
        } else {
          break
        }
      }

      setActiveId(atual)
    }

    const agendar = () => {
      if (frame === 0) frame = requestAnimationFrame(calcular)
    }

    calcular()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)

    return () => {
      if (frame !== 0) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
    }
  }, [ids, offset])

  return activeId
}
