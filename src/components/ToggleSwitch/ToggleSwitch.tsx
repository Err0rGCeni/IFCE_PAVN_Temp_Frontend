// frontend/src/components/ToggleSwitch/ToggleSwitch.tsx
/**
 * Componente de interruptor (switch) acessível e controlado.
 *
 * @module ToggleSwitch
 */

import type { ReactElement } from "react";

import styles from "./ToggleSwitch.module.css";

/** Propriedades do componente {@link ToggleSwitch}. */
export interface ToggleSwitchProps {
  /** Texto exibido ao lado do interruptor. */
  label: string;
  /** Estado atual: `true` para ligado, `false` para desligado. */
  checked: boolean;
  /**
   * Chamado quando o usuário alterna o interruptor.
   *
   * @param checked - Novo estado escolhido pelo usuário.
   */
  onChange: (checked: boolean) => void;
}

/**
 * Interruptor do tipo liga/desliga.
 *
 * É um **componente controlado**: o estado fica no componente pai, que o
 * informa por `checked` e o atualiza em `onChange`. Usa um
 * `<input type="checkbox" role="switch">` escondido visualmente, o que
 * mantém o suporte a teclado e a leitores de tela.
 *
 * @param props - Propriedades do componente.
 * @returns O elemento do interruptor.
 *
 * @example
 * ```tsx
 * const [enabled, setEnabled] = useState<boolean>(false);
 *
 * <ToggleSwitch label="Ativo" checked={enabled} onChange={setEnabled} />
 * ```
 */
export function ToggleSwitch({
  label,
  checked,
  onChange,
}: ToggleSwitchProps): ReactElement {
  return (
    <label className={styles.container}>
      <input
        type="checkbox"
        role="switch"
        className={styles.input}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
      <span>Tema</span>
    </label>
  );
}