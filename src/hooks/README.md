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

Lógica com estado reutilizável. Hooks começam com `use`.

| Hook | Função |
| :--- | :--- |
| `useTheme` | Tema claro/escuro salvo no `localStorage` |
| `useApiHealth` | Consulta a API a cada 20 s |
| `useSolarData` | Carrega e altera instalações e leituras |

**`useEffect`** sincroniza o componente com algo externo (DOM, temporizador, rede). A função que ele retorna faz a limpeza, como cancelar o `setInterval`.

## Links

- [Serviços](../services/README.md)
- [Tipos](../types/README.md)
- [Voltar para src/](../README.md)
