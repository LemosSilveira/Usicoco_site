import { useEffect, useState } from 'react'

/**
 * Largura real da scrollbar nativa do navegador, em px.
 *
 * Existe porque `position: fixed; right: 0` posiciona relativo ao viewport
 * inteiro, não ao espaço útil — com scrollbar clássica (não overlay, comum
 * no Windows e no Firefox), um elemento fixo encostado em `right: 0` fica
 * exatamente embaixo da scrollbar, escondido por ela. Scrollbar overlay
 * (comum no Chrome/Edge em Windows moderno e no macOS) não ocupa espaço
 * físico, então aqui o valor dá 0 e não muda nada.
 */
export function useLarguraScrollbar(): number {
  const [largura, setLargura] = useState(0)

  useEffect(() => {
    const medir = () => setLargura(window.innerWidth - document.documentElement.clientWidth)

    medir()
    window.addEventListener('resize', medir)
    return () => window.removeEventListener('resize', medir)
  }, [])

  return largura
}
