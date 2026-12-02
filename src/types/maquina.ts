/**
 * Uma máquina da Linha — os equipamentos, em sequência de processo (01 → 04).
 * Não confundir com `Produto`, que são os materiais que saem do processo.
 */
export interface Maquina {
  /** Usado como key de lista e como âncora/id quando necessário */
  id: string
  /** Posição na sequência do processo; exibida como 01, 02... */
  etapa: number
  nome: string
  /** Descrição factual do que a máquina faz */
  descricao: string
  /**
   * O que a máquina produz — rótulo curto em caixa alta (chip com ícone de
   * check), conforme o nó "Saída" do Figma. Pode ter 1 ou mais itens.
   */
  saida: string[]
  /** URL resolvida pelo Vite (import do .webp em src/assets/fotos) */
  imagem: string
  /** Texto alternativo descritivo — obrigatório por acessibilidade */
  imagemAlt: string
}
