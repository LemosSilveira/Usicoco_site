import type { SVGProps } from 'react'
import { icones, type NomeIcone } from './icones'

export interface IconeProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  nome: NomeIcone
  /** Rótulo para leitor de tela. Sem ele o ícone é tratado como decorativo. */
  titulo?: string
}

/** Ícone 24x24 do design system; a cor vem do `color` do elemento pai. */
export function Icone({ nome, titulo, ...props }: IconeProps) {
  const Svg = icones[nome]

  return (
    <Svg
      width={24}
      height={24}
      role={titulo ? 'img' : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
      focusable="false"
      {...props}
    />
  )
}
