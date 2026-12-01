import type { Maquina } from '@/types/maquina'

import classificadorImg from '@/assets/fotos/classificador-de-fibras-de-coco.webp'
import desfibradorImg from '@/assets/fotos/desfibrador-de-cascas.webp'
import peneiraImg from '@/assets/fotos/peneira-rotativa.webp'
import prensaImg from '@/assets/fotos/prensa.webp'

/**
 * A Linha: as 4 máquinas na sequência do processo.
 *
 * As descrições foram reescritas a partir do briefing do cliente (o mesmo que
 * define as saídas em content/produtos.ts) — não são texto de marketing.
 * Os "destaques" que existiam aqui antes eram invenção minha e foram removidos
 * a pedido do cliente e da Vitral.
 */
export const maquinas: Maquina[] = [
  {
    id: 'desfibrador-de-cascas',
    etapa: 1,
    nome: 'Desfibrador de Cascas',
    descricao:
      'Abre a casca seca do coco e a desfibra, separando o material em pó e fibra. É a primeira etapa do processo.',
    imagem: desfibradorImg,
    imagemAlt: 'Desfibrador de cascas de coco da Usicoco visto de frente',
  },
  {
    id: 'classificador-de-fibras-de-coco',
    etapa: 2,
    nome: 'Classificador de Fibras de Coco',
    descricao:
      'Remove o pó e os grumos que saem junto da fibra no desfibramento, entregando a fibra limpa.',
    imagem: classificadorImg,
    imagemAlt: 'Classificador de fibras de coco da Usicoco visto de frente',
  },
  {
    id: 'peneira-rotativa',
    etapa: 3,
    nome: 'Peneira Rotativa',
    descricao:
      'Peneira o pó, separando a fração mais fina dos restos de fibra que ainda vêm misturados.',
    imagem: peneiraImg,
    imagemAlt: 'Peneira rotativa para pó de coco da Usicoco',
  },
  {
    id: 'prensa-enfardadeira',
    etapa: 4,
    nome: 'Prensa Enfardadeira',
    descricao:
      'Prensa a fibra em fardos de aproximadamente 90 kg, reduzindo o volume para transporte e armazenagem.',
    imagem: prensaImg,
    imagemAlt: 'Prensa enfardadeira de fibra de coco da Usicoco',
  },
]
