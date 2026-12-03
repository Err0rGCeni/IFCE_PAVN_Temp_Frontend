// frontend/src/utils/format.ts
/**
 * Funções de formatação para exibição.
 *
 * @module utils/format
 */

/**
 * Converte uma data ISO (`AAAA-MM-DD`) para `DD/MM/AAAA`.
 *
 * Não usa `new Date()`: uma data sem hora é lida como UTC e, no Brasil,
 * apareceria como o dia anterior.
 *
 * @param isoDate - Data no formato ISO.
 * @returns A data no formato brasileiro.
 */
export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}
