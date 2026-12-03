// frontend/src/env.d.ts
/// <reference types="vite/client" />

/** Variáveis de ambiente expostas pelo Vite (prefixo `VITE_`). */
interface ImportMetaEnv {
  /** URL base da API REST (sem barra final). */
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}