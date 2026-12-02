import type { Produto } from '@/types/produto'

/**
 * Os 4 produtos — o que sai do processo, não as máquinas (essas estão em
 * content/maquinas.ts). Texto do briefing do cliente: NÃO reescrever sem
 * confirmação.
 *
 * O Card de Produto do Figma (nó 30:2) mostra "Saída da etapa 0X" como um
 * rótulo separado (campo "Dado"), não concatenado à descrição — por isso
 * aqui `descricao` não repete esse prefixo; o rótulo é derivado de `etapa`
 * no componente. É reestruturação de apresentação, a frase do cliente
 * continua inteira, só dividida em dois campos visuais.
 *
 * Copy conferido direto contra as 4 instâncias reais do Card de Produto no
 * Figma (nós 52:119/124/129/134) em 02/12/2026 — fonte de verdade, já que o
 * handoff foi fechado. Duas correções vieram daí: a descrição do "Pó
 * peneirado" estava truncada (faltava "e dos demais elementos do
 * processo"), e "Fardo de fibra" não leva "(~90 kg)" no nome — o peso já
 * está na descrição, repetir no nome é redundância que o Figma não tem.
 */
export const produtos: Produto[] = [
  {
    id: 'po-da-casca-de-coco',
    etapa: 1,
    nome: 'Pó da casca de coco',
    descricao: 'Resultado direto do desfibramento da casca seca.',
  },
  {
    id: 'fibra-de-coco',
    etapa: 2,
    nome: 'Fibra de coco',
    descricao: 'Fibra já livre do pó e dos grumos do desfibramento.',
  },
  {
    id: 'po-peneirado',
    etapa: 3,
    nome: 'Pó peneirado',
    descricao: 'Fração mais fina, separada dos restos de fibra e dos demais elementos do processo.',
  },
  {
    id: 'fardo-de-fibra',
    etapa: 4,
    nome: 'Fardo de fibra',
    descricao: 'Fibra prensada em fardos de aproximadamente 90 kg.',
  },
]
