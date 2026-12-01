import type { Produto } from '@/types/produto'

/**
 * Os 4 produtos — o que sai do processo, não as máquinas (essas estão em
 * content/maquinas.ts). Texto exato do briefing do cliente: NÃO é placeholder,
 * não reescrever sem confirmação.
 */
export const produtos: Produto[] = [
  {
    id: 'po-da-casca-de-coco',
    etapa: 1,
    nome: 'Pó da casca de coco',
    descricao: 'Saída da etapa 01. Resultado direto do desfibramento da casca seca.',
  },
  {
    id: 'fibra-de-coco',
    etapa: 2,
    nome: 'Fibra de coco',
    descricao: 'Saída da etapa 02. Fibra já livre do pó e dos grumos do desfibramento.',
  },
  {
    id: 'po-peneirado',
    etapa: 3,
    nome: 'Pó peneirado',
    descricao: 'Saída da etapa 03. Fração mais fina, separada dos restos de fibra.',
  },
  {
    id: 'fardo-de-fibra',
    etapa: 4,
    nome: 'Fardo de fibra (~90 kg)',
    descricao: 'Saída da etapa 04. Fibra prensada em fardos de aproximadamente 90 kg.',
  },
]
