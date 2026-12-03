// frontend/src/pages/About/About.tsx
/**
 * Página sobre a aplicação (`/about`).
 *
 * @module pages/About
 */

import type { ReactElement } from "react";

//import { ApiStatus } from "../../components/ApiStatus/ApiStatus";
//import { ToggleSwitch } from "../../components/ToggleSwitch/ToggleSwitch";
//import { useTheme } from "../../hooks/useTheme";

import styles from "./About.module.css";

interface AboutProps {
  onNavigate: (page: "home" | "about") => void;
}

/**
 * Página sobre a aplicação.
 *
 * @returns O elemento da página.
 */
export function About({ onNavigate }: AboutProps): ReactElement {
  // const { theme, setTheme } = useTheme();

  return (
    <main className={styles.page}>
      <h1>Sobre o Aplicativo</h1>
    </main>
  );
}