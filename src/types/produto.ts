/**
 * Um produto — o material que sai do processo (pó, fibra, fardo).
 * Não confundir com `Maquina`, que são os equipamentos da Linha.
 */
export interface Produto {
  /** Usado como key de lista */
  id: string
  nome: string
  /** Etapa da Linha que gera este produto (01 → 04) */
  etapa: number
  descricao: string
}
