/** Formata o número da etapa do processo como 01, 02, 03, 04. */
export function formatarEtapa(etapa: number): string {
  return String(etapa).padStart(2, '0')
}
