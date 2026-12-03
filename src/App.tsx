// frontend/src/App.tsx
/**
 * Componente raiz da aplicação.
 *
 * @module App
 */

import { useState, type ReactElement } from "react";

import { Home } from "./pages/Home/Home";
import { About } from "./pages/About/About";
import { ApiStatus } from "./components/ApiStatus/ApiStatus";
import { ToggleSwitch } from "./components/ToggleSwitch/ToggleSwitch";
import { useTheme } from "./hooks/useTheme";

import styles from "./App.module.css";

type Page = "home" | "about";

/**
 * Raiz da aplicação. Gerencia o tema global, barra de navegação
 * e alternância entre páginas.
 *
 * @returns O elemento raiz.
 */
function App(): ReactElement {
  const { theme, setTheme } = useTheme();
  const [currentPage, setCurrentPage] = useState<Page>("home");

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <ToggleSwitch
          label={theme === "dark" ? "Tema escuro" : "Tema claro"}
          checked={theme === "dark"}
          onChange={(checked) => setTheme(checked ? "dark" : "light")}
        />
        <ApiStatus />
      </header>

      <nav className={styles.nav} aria-label="Navegação principal">
        <button
          type="button"
          className={currentPage === "home" ? styles.active : styles.navButton}
          onClick={() => setCurrentPage("home")}
        >
          Início
        </button>
        <button
          type="button"
          className={currentPage === "about" ? styles.active : styles.navButton}
          onClick={() => setCurrentPage("about")}
        >
          Sobre
        </button>
      </nav>

      <main className={styles.main}>
        {currentPage === "home" && <Home />}
        {currentPage === "about" && <About />}
      </main>
    </div>
  );
}

export default App;