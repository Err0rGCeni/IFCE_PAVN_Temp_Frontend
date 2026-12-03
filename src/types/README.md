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

- `solar.ts`: espelha os schemas `Create`, `Update` e `Read` do backend.
- `health.ts`: estado da conexão.

**Tipos utilitários:** `Omit<T, "id">` remove um campo e `Partial<T>` torna todos opcionais.

Os tipos somem na compilação: eles não validam o que a API devolve em tempo de execução.

## Links

- [Serviços](../services/README.md)
- [Voltar para src/](../README.md)
