import type { Produto } from '@/types/produto'

import classificadorImg from '@/assets/fotos/classificador-de-fibras-de-coco.webp'
import desfibradorImg from '@/assets/fotos/desfibrador-de-cascas.webp'
import peneiraImg from '@/assets/fotos/peneira-rotativa.webp'
import prensaImg from '@/assets/fotos/prensa.webp'

/**
 * PLACEHOLDER: os nomes e a ordem dos produtos são reais (vieram dos assets),
 * mas resumo/descricao/destaques são texto provisório até o cliente enviar
 * as especificações técnicas definitivas.
 */
export const produtos: Produto[] = [
  {
    id: 'desfibrador-de-cascas',
    nome: 'Desfibrador de Cascas',
    resumo: 'Primeira etapa do beneficiamento: separa fibra e pó da casca do coco.',
    descricao:
      'Equipamento robusto para o processamento inicial da casca de coco verde ou seco, separando a fibra do pó com alto rendimento e baixo consumo. Construção reforçada para operação contínua.',
    destaques: [
      'Alta taxa de desfibramento',
      'Estrutura reforçada para operação contínua',
      'Manutenção simplificada',
    ],
    imagem: desfibradorImg,
    imagemAlt: 'Desfibrador de cascas de coco da Usicoco visto de frente',
  },
  {
    id: 'classificador-de-fibras-de-coco',
    nome: 'Classificador de Fibras de Coco',
    resumo: 'Separa a fibra por comprimento, elevando o valor do produto final.',
    descricao:
      'Classifica a fibra já desfibrada em diferentes faixas de comprimento, permitindo destinar cada tipo ao seu melhor mercado. Regulagem ajustável conforme a especificação de saída desejada.',
    destaques: [
      'Classificação por faixa de comprimento',
      'Regulagem ajustável',
      'Maior valor agregado por tonelada',
    ],
    imagem: classificadorImg,
    imagemAlt: 'Classificador de fibras de coco da Usicoco visto de frente',
  },
  {
    id: 'peneira-rotativa',
    nome: 'Peneira Rotativa',
    resumo: 'Peneiramento do pó de coco com separação de impurezas.',
    descricao:
      'Realiza a separação granulométrica do pó de coco e a remoção de resíduos e fibras remanescentes, entregando um substrato mais uniforme e pronto para ensacamento.',
    destaques: [
      'Separação granulométrica uniforme',
      'Remoção de impurezas e fibras residuais',
      'Baixo consumo de energia',
    ],
    imagem: peneiraImg,
    imagemAlt: 'Peneira rotativa para pó de coco da Usicoco',
  },
  {
    id: 'prensa',
    nome: 'Prensa',
    resumo: 'Compactação do pó e da fibra para transporte e armazenagem.',
    descricao:
      'Compacta o pó e a fibra de coco em fardos ou blocos, reduzindo drasticamente o volume e o custo de frete, além de facilitar o armazenamento e a exportação.',
    destaques: [
      'Redução significativa de volume',
      'Fardos padronizados',
      'Menor custo de frete e estocagem',
    ],
    imagem: prensaImg,
    imagemAlt: 'Prensa para fibra e pó de coco da Usicoco',
  },
]
