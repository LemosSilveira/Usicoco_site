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

  /*
   * Copy real do Figma (frame Home 35:3), não mais placeholder.
   * Sem quebra de linha manual: o `\n` fixo do desktop quebrava em lugar
   * errado no mobile — o texto reflui sozinho nos dois breakpoints.
   */
  hero: {
    eyebrow: 'Máquinas para processamento de casca de coco',
    titulo: 'Da casca ao fardo, numa linha só',
    subtitulo:
      'A USICOCO fabrica as quatro máquinas que transformam a casca de coco seco em pó, fibra e fardo prensado. Tecnologia de ponta para extrair o máximo valor de um resíduo.',
    // Aponta para a Linha (as máquinas), não para Produtos (as saídas do
    // processo): é a máquina que o comprador B2B vem buscar.
    ctaPrimario: { label: 'Ver a linha', href: '#linha' },
    ctaSecundario: { label: 'Falar com a Usicoco', href: '#contato' },
    prova: ['4 máquinas', 'Linha sequencial', 'Fardos de ~90 kg'],
  },

  sobre: {
    eyebrow: 'Sobre a Usicoco',
    titulo: 'Especializados em uma coisa só',
    selo: 'Quatro produtos de um resíduo',
    paragrafos: [
      'A USICOCO é especializada na fabricação de máquinas de ponta para processamento de cascas de coco. Com tecnologia avançada e inovação constante, nossas máquinas são projetadas para extrair o máximo valor das cascas de coco, transformando-as em produtos úteis e sustentáveis.',
      'Atendemos usinas de beneficiamento de coco, produtores agrícolas e a indústria de substrato e fibra. Fabricação em Fortaleza, Ceará.',
    ],
    fatos: [
      {
        id: 'linha-completa',
        titulo: 'Linha completa',
        descricao:
          'Quatro máquinas que cobrem o processo do início ao fim, do desfibramento ao enfardamento.',
      },
      {
        id: 'processo-sequencial',
        titulo: 'Processo sequencial',
        descricao:
          'Cada máquina recebe o material da anterior e entrega a matéria-prima pronta para a seguinte.',
      },
      {
        id: 'quatro-produtos',
        titulo: 'Quatro produtos',
        descricao:
          'Pó da casca de coco, fibra de coco, pó peneirado e fardos de aproximadamente 90 kg.',
      },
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
    eyebrow: 'Contato',
    titulo: 'Fale com quem fabrica',
    descricao:
      'Conte qual etapa do processo você quer montar ou ampliar e retornamos com a recomendação de equipamentos.',
    email: 'contato@usicoco.com.br',
    whatsapp: {
      label: '+55 85 98929-6683',
      href: 'https://wa.me/5585989296683',
    },
    cidade: 'Fortaleza - CE',
  },

  /**
   * Rodapé: mesmos canais de contato de cima, o Figma só exibe tudo de novo
   * no fim da página. Os labels de navegação são mais descritivos que os do
   * header (que precisam caber num espaço apertado) — por isso não
   * reaproveitam `navItems` diretamente.
   */
  rodape: {
    tagline: 'Reciclando Soluções',
    localizacao: 'Fortaleza · Ceará · Brasil',
    navTitulo: 'Navegação',
    navItens: [
      { id: 'sobre', label: 'Sobre' },
      { id: 'linha', label: 'A linha de produção' },
      { id: 'produtos', label: 'Produtos' },
      { id: 'contato', label: 'Contato' },
    ],
    contatoTitulo: 'Fale com a Usicoco',
    copyrightSufixo: 'Fabricação de máquinas para processamento de cascas de coco',
  },
} as const
