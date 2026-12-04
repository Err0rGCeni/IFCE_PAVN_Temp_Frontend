// frontend/src/components/ApiStatus/ApiStatus.tsx
/**
 * Indicador visual do estado de conexão com a API.
 *
 * @packageDocumentation
 */

import type { ReactElement } from "react";

import { useApiHealth } from "../../hooks/useApiHealth";
import type { ApiStatus as ApiStatusValue } from "../../types/health";

import styles from "./ApiStatus.module.css";

/** Texto exibido para cada estado. */
const STATUS_LABELS: Record<ApiStatusValue, string> = {
  checking: "Verificando API...",
  online: "API online",
  offline: "API offline",
};

/**
 * Mostra um ponto colorido e um texto com o estado da API.
 *
 * @remarks
 * Verde indica online, vermelho indica offline e amarelo indica que a
 * primeira verificação ainda está em andamento. O contêiner usa
 * `role="status"`, então leitores de tela anunciam as mudanças.
 *
 * @returns O elemento do indicador.
 *
 * @example
 * ```tsx
 * <ApiStatus />
 * ```
 */
export function ApiStatus(): ReactElement {
  const status = useApiHealth();

  return (
    <div className={styles.container} role="status" aria-live="polite">
      <span className={styles.dot} data-status={status} aria-hidden="true" />
      <span>{STATUS_LABELS[status]}</span>
    </div>
  );
}
