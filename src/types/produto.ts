/**
 * Um produto — o material que sai do processo (pó, fibra, fardo).
 * Não confundir com `Maquina`, que são os equipamentos da Linha.
 */
export interface Produto {
  /** Usado como key de lista */
  id: string
  nome: string
  /** Etapa da Linha que gera este produto (01 → 04) — também gera o rótulo "Saída da etapa 0X" */
  etapa: number
  /** Sem o prefixo "Saída da etapa 0X.": isso é rótulo próprio no card, derivado de `etapa` */
  descricao: string
  /** URL resolvida pelo Vite (import do .webp em src/assets/fotos) */
  imagem: string
  /** Texto alternativo descritivo — obrigatório por acessibilidade */
  imagemAlt: string
}
