export interface Produto {
  /** Usado como key de lista e como âncora/id quando necessário */
  id: string
  nome: string
  /** Chamada curta, 1 linha — usada no card */
  resumo: string
  /** Descrição completa, 2-4 linhas */
  descricao: string
  /** Bullets de aplicação/capacidade mostrados no card */
  destaques: string[]
  /** URL resolvida pelo Vite (import do .webp em src/assets/fotos) */
  imagem: string
  /** Texto alternativo descritivo — obrigatório por acessibilidade */
  imagemAlt: string
}
