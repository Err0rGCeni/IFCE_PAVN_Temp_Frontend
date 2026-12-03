---
title: components/
tags:
  - frontend
  - react
  - components
aliases:
  - Componentes
---

# components/

Peças reutilizáveis da interface, uma pasta por componente.

| Componente | Função |
| :--- | :--- |
| `ApiStatus` | Indica se a API está no ar |
| `ToggleSwitch` | Alterna o tema |
| `SolarCRUD` | Formulários de criar, consultar, atualizar e excluir |
| `SolarPlantCard` | Instalação e suas leituras (1:N) |
| `GenerationReadingList` | Leituras ordenadas por data |

## Dentro de `SolarCRUD`

| Arquivo | Função |
| :--- | :--- |
| `validation.ts` | Regras iguais às do backend |
| `converters.ts` | Texto do formulário ↔ tipos da API |
| `hints.ts` | Cor das mensagens de ajuda |
| `PlantFields.tsx`, `ReadingFields.tsx` | Campos reaproveitados em criar e atualizar |

## Conceitos

- **Componente controlado:** o valor do campo vive no estado do React.
- **`key`:** ao mudar, o React descarta o componente e cria outro, zerando o estado.
- **CSS Modules:** as classes de `*.module.css` são locais ao componente.
- **`index.ts`:** reexporta o componente e encurta os imports.

## Links

- [Tipos](../types/README.md)
- [Hooks](../hooks/README.md)
- [Utilitários](../utils/README.md)
- [Voltar para src/](../README.md)
