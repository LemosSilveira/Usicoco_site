// O site é tema escuro: a variante branca é a legível aqui.
// (A colorida só serviria sobre fundo claro.)
import logoBranco from '@/assets/logos/logo-brancoNoPreto.svg'

export interface NavItem {
  /** id da <section> correspondente — usado na âncora e no scrollspy */
  id: string
  label: string
}

/** Ordem das seções na página = ordem da navegação */
export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'linha', label: 'A linha' },
  { id: 'produtos', label: 'Produtos' },
  { id: 'contato', label: 'Contato' },
]

/**
 * PLACEHOLDER: todo o texto institucional abaixo é provisório, para validar
 * estrutura e layout. Substituir pelo conteúdo final do cliente.
 */
export const site = {
  nome: 'Usicoco',
  logo: logoBranco,
  tagline: 'Máquinas para o beneficiamento da fibra e do pó de coco',

  hero: {
    titulo: 'Equipamentos para transformar a casca do coco em valor',
    subtitulo:
      'Projetamos e fabricamos máquinas para todas as etapas do beneficiamento do coco — do desfibramento à prensagem — com foco em rendimento, robustez e manutenção simples.',
    // Aponta para a Linha (as máquinas), não para Produtos (as saídas do
    // processo): é a máquina que o comprador B2B vem buscar. Decisão do
    // cliente em 01/12/2026.
    ctaPrimario: { label: 'Ver as máquinas', href: '#linha' },
    ctaSecundario: { label: 'Falar com a Usicoco', href: '#contato' },
  },

  sobre: {
    titulo: 'Sobre a Usicoco',
    paragrafos: [
      'A Usicoco desenvolve e fabrica equipamentos para o beneficiamento da casca do coco, atendendo produtores e indústrias que querem aproveitar integralmente a matéria-prima.',
      'Nossa linha cobre o processo completo: desfibramento, classificação da fibra, peneiramento do pó e prensagem para transporte — máquinas pensadas para operar em regime contínuo com manutenção acessível.',
    ],
  },

  /**
   * Dados de contato reais, reconfirmados diretamente com o cliente em
   * 01/12/2026 — o número de WhatsApp registrado antes estava errado.
   * É o canal comercial principal da empresa: não alterar sem reconfirmar.
   *
   * Sem formulário com backend: o contato acontece por e-mail e WhatsApp diretos.
   */
  contato: {
    titulo: 'Entre em contato',
    descricao:
      'Conte qual etapa do processo você quer montar ou ampliar e retornamos com a recomendação de equipamentos.',
    email: 'contato@usicoco.com.br',
    whatsapp: {
      label: '+55 85 98929-6683',
      href: 'https://wa.me/5585989296683',
    },
    cidade: 'Fortaleza - CE',
  },
} as const
