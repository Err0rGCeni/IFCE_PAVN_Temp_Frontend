// frontend/src/utils/format.ts
/**
 * Funções de formatação para exibição.
 *
 * @packageDocumentation
 */

/**
 * Converte uma data ISO (`AAAA-MM-DD`) para `DD/MM/AAAA`.
 *
 * @remarks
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

/**
 * Formata um número no padrão brasileiro, com até 2 casas decimais.
 *
 * @param value - Número a exibir.
 * @returns Texto como `310,5`.

export function formatNumber(value: number): string {
  return value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
}
*/