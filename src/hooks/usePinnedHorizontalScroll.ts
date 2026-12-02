import { useEffect, useRef, useState } from 'react'

export interface PinnedHorizontalScroll {
  /** vai no wrapper alto — define a distância total de rolagem do efeito */
  wrapperRef: React.RefObject<HTMLDivElement | null>
  /** vai na faixa de painéis — usado para medir a largura total a percorrer */
  trilhoRef: React.RefObject<HTMLUListElement | null>
  /** deslocamento horizontal já calculado, em px (0 quando `ativo` é false) */
  translateX: number
  /** false em mobile ou com prefers-reduced-motion: o chamador deve cair para layout vertical normal */
  ativo: boolean
}

const CONSULTA_DESKTOP = '(min-width: 1024px)'
const CONSULTA_MOVIMENTO_REDUZIDO = '(prefers-reduced-motion: reduce)'

/**
 * Pinned horizontal scroll: a rolagem vertical do usuário dentro de um
 * wrapper alto é convertida em deslocamento horizontal de uma faixa de
 * painéis, que fica "presa" (position: sticky) na viewport enquanto isso
 * acontece.
 *
 * Decisões:
 * - Mede as larguras reais via ref em vez de assumir N × 100%, então
 *   funciona com qualquer padding/gap na faixa.
 * - NÃO intercepta `wheel`: o usuário continua usando a rolagem nativa do
 *   navegador (crucial para trackpad, scroll por teclado e leitores de tela).
 * - Desativa sozinho em mobile e com `prefers-reduced-motion: reduce` — o
 *   chamador usa `ativo` para trocar de layout via CSS.
 */
export function usePinnedHorizontalScroll(): PinnedHorizontalScroll {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const trilhoRef = useRef<HTMLUListElement>(null)
  const [translateX, setTranslateX] = useState(0)
  const [ativo, setAtivo] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia(CONSULTA_DESKTOP)
    const movimentoReduzido = window.matchMedia(CONSULTA_MOVIMENTO_REDUZIDO)

    const atualizarAtivo = () => setAtivo(desktop.matches && !movimentoReduzido.matches)
    atualizarAtivo()

    desktop.addEventListener('change', atualizarAtivo)
    movimentoReduzido.addEventListener('change', atualizarAtivo)
    return () => {
      desktop.removeEventListener('change', atualizarAtivo)
      movimentoReduzido.removeEventListener('change', atualizarAtivo)
    }
  }, [])

  useEffect(() => {
    // quando inativo, translateX fica sem uso: o chamador só aplica o
    // transform ao estilo quando `ativo` é true, então não há necessidade
    // (nem é seguro, para o React Compiler) de zerar o estado aqui
    if (!ativo) return

    let frame = 0

    const calcular = () => {
      frame = 0

      const wrapper = wrapperRef.current
      const trilho = trilhoRef.current
      // o pai do trilho é o contêiner sticky — medir a altura dele (não a da
      // viewport) é o que torna o cálculo correto independente da altura do
      // header, já que o sticky é deslocado por `top: var(--altura-header)`
      const sticky = trilho?.parentElement
      if (!wrapper || !trilho || !sticky) return

      const larguraVisivel = sticky.clientWidth
      const deslocamentoMaximo = Math.max(trilho.scrollWidth - larguraVisivel, 0)

      const topoWrapper = wrapper.getBoundingClientRect().top + window.scrollY
      const distanciaRolavel = wrapper.offsetHeight - sticky.clientHeight

      const progresso =
        distanciaRolavel > 0
          ? Math.min(Math.max((window.scrollY - topoWrapper) / distanciaRolavel, 0), 1)
          : 0

      setTranslateX(-progresso * deslocamentoMaximo)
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
  }, [ativo])

  return { wrapperRef, trilhoRef, translateX, ativo }
}
