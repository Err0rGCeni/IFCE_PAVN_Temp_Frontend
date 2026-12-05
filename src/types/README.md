---
title: types/
tags:
  - frontend
  - typescript
  - types
aliases:
  - Tipos
---

# types/

Contratos de dados em TypeScript.

| Arquivo | Conteúdo |
| :--- | :--- |
| `solar.ts` | Instalações e leituras (`Create`, `Update` e leitura) |
| `radiation.ts` | Resposta da consulta de radiação solar |
| `health.ts` | Estado da conexão com a API |

## Conceitos

- **Tipos utilitários:** `Omit<T, "id">` remove um campo e `Partial<T>` torna todos opcionais.
- **`snake_case`:** os campos seguem as chaves do JSON enviado pelo backend.
- **`null`:** `number | null` obriga a tratar a falta de dado antes de usar o valor.
- **Sem validação em execução:** os tipos somem na compilação e não conferem o que a API devolve.

## Links

- [Serviços](../services/README.md)
- [Hooks](../hooks/README.md)
- [Voltar para src/](../README.md)