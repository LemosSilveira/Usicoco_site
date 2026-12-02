import type { Maquina } from '@/types/maquina'

import classificadorImg from '@/assets/fotos/classificador-de-fibras-de-coco.webp'
import desfibradorImg from '@/assets/fotos/desfibrador-de-cascas.webp'
import peneiraImg from '@/assets/fotos/peneira-rotativa.webp'
import prensaImg from '@/assets/fotos/prensa.webp'

/**
 * A Linha: as 4 máquinas na sequência do processo.
 *
 * Descrição e `saida` são texto EXATO do Figma (frame Home, seção "A Linha",
 * nós 46:44/68/92/116) — não parafrasear. Note que o rótulo de saída da
 * Etapa 02 é "FIBRA LIMPA", não "Fibra de coco" como em content/produtos.ts:
 * é intencional, rótulo de chip ≠ nome do produto.
 */
export const maquinas: Maquina[] = [
  {
    id: 'desfibrador-de-cascas',
    etapa: 1,
    nome: 'Desfibrador de Cascas',
    descricao:
      'Dilacera as cascas de coco seco e abre a linha, produzindo o pó da casca de coco e a fibra de coco.',
    saida: ['Pó da casca', 'Fibra de coco'],
    imagem: desfibradorImg,
    imagemAlt: 'Desfibrador de cascas de coco da Usicoco visto de frente',
  },
  {
    id: 'classificador-de-fibras-de-coco',
    etapa: 2,
    nome: 'Classificador de Fibras de Coco',
    descricao:
      'Melhora a qualidade da fibra que vem do desfibrador, retirando o pó e os grumos remanescentes da etapa anterior.',
    saida: ['Fibra limpa'],
    imagem: classificadorImg,
    imagemAlt: 'Classificador de fibras de coco da Usicoco visto de frente',
  },
  {
    id: 'peneira-rotativa',
    etapa: 3,
    nome: 'Peneira Rotativa',
    descricao:
      'Separa o pó de coco mais fino dos restos de fibra e dos demais elementos do processo de extração, gerando pó peneirado de alta qualidade.',
    saida: ['Pó peneirado'],
    imagem: peneiraImg,
    imagemAlt: 'Peneira rotativa para pó de coco da Usicoco',
  },
  {
    id: 'prensa-enfardadeira',
    etapa: 4,
    nome: 'Prensa Enfardadeira',
    descricao: 'Prensa a fibra de coco em fardos de aproximadamente 90 kg.',
    saida: ['Fardos de ~90 kg'],
    imagem: prensaImg,
    imagemAlt: 'Prensa enfardadeira de fibra de coco da Usicoco',
  },
]
