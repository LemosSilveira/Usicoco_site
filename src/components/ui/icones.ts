import Check from '@/assets/icons/check.svg?react'
import Email from '@/assets/icons/email.svg?react'
import Engrenagem from '@/assets/icons/engrenagem.svg?react'
import Fechar from '@/assets/icons/fechar.svg?react'
import Menu from '@/assets/icons/menu.svg?react'
import SetaBaixo from '@/assets/icons/seta-baixo.svg?react'
import SetaDireita from '@/assets/icons/seta-direita.svg?react'
import Whatsapp from '@/assets/icons/whatsapp.svg?react'

/**
 * Ícones do design system: 24x24, traço 2px, cor por `currentColor`.
 * Os SVGs vêm exportados do Figma — não redesenhar nem editar o path.
 */
export const icones = {
  check: Check,
  email: Email,
  engrenagem: Engrenagem,
  fechar: Fechar,
  menu: Menu,
  'seta-baixo': SetaBaixo,
  'seta-direita': SetaDireita,
  whatsapp: Whatsapp,
} as const

export type NomeIcone = keyof typeof icones
