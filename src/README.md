---
title: src/
tags:
  - frontend
  - source
aliases:
  - Código-fonte
---

# src/

Ponto de partida: `main.tsx` monta o `App.tsx`, que cuida do tema e da navegação.

## Fluxo de dados

```mermaid
flowchart TD
    App --> Home
    App --> About
    Home -->|dados e funções| SolarCRUD
    Home -->|plant e readings| SolarPlantCard
    SolarPlantCard --> GenerationReadingList
```

**Fluxo unidirecional:** os dados descem por *props* e as alterações sobem por funções (`onCreatePlant` etc.). O estado fica no ancestral comum, a `Home`.

## Comentários

- **[TSDoc](https://tsdoc.org/):** blocos `/** */` com `@param`, `@returns`, `@throws`, `@remarks` e `@packageDocumentation` (descrição do arquivo). O editor exibe esse texto ao passar o mouse.
- **CSSDoc:** convenção semelhante para CSS, com `@file` no topo e `@section` em cada bloco de regras. Não é verificada por ferramentas neste projeto.

## Links

- [Componentes](./components/README.md)
- [Páginas](./pages/README.md)
- [Hooks](./hooks/README.md)
- [Serviços](./services/README.md)
- [Tipos](./types/README.md)
- [Utilitários](./utils/README.md)
- [Estilos](./styles/README.md)
- [Constantes](./constants/README.md)
- [Recursos](./assets/README.md)
