import { useEffect, useState } from 'react'

/**
 * Progresso de rolagem da página inteira, de 0 (topo) a 1 (fim).
 * Usada pela barra de progresso lateral.
 */
export function useScrollProgress(): number {
  const [progresso, setProgresso] = useState(0)

  useEffect(() => {
    let frame = 0

    const calcular = () => {
      frame = 0
      const alturaRolavel = document.documentElement.scrollHeight - window.innerHeight
      setProgresso(alturaRolavel > 0 ? Math.min(Math.max(window.scrollY / alturaRolavel, 0), 1) : 0)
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
  }, [])

  return progresso
}
