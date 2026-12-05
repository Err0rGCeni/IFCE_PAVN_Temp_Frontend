---
title: hooks/
tags:
  - frontend
  - react
  - hooks
aliases:
  - Hooks
---

# hooks/

Lógica com estado reutilizável. Por convenção, os nomes começam com `use`.

| Hook | Função |
| :--- | :--- |
| `useTheme` | Tema claro/escuro, salvo no `localStorage` |
| `useApiHealth` | Verifica a API a cada 20 s |
| `useSolarData` | Carrega e altera instalações e leituras |
| `useSolarRadiation` | Consulta a radiação de uma instalação |

## Conceitos

- **`useEffect`:** sincroniza o componente com algo externo (DOM, temporizador, rede). A função retornada faz a limpeza.
- **Resposta atrasada:** `useSolarRadiation` ignora o resultado de uma consulta que já foi substituída por outra.

## Links

- [Serviços](../services/README.md)
- [Tipos](../types/README.md)
- [Constantes](../constants/README.md)