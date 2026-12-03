---
title: frontend/
tags:
  - root
  - frontend
  - react
aliases:
  - Frontend
---

# frontend/

Interface do **Monitoramento de Geração Solar** (proposta 19), em React + TypeScript + Vite.

> [!note] Pré-requisito
> Suba o backend antes: `uvicorn app.main:app --reload` (porta 8000).

## Como executar

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # checagem de tipos + build de produção
```

A URL da API vem de `VITE_API_URL` (veja `.env.example`; padrão `http://localhost:8000`).

## Conceitos

- **SPA:** uma única página HTML; o React troca o conteúdo sem recarregar.
- **Vite:** servidor de desenvolvimento e empacotador. Ele **não** checa tipos; quem faz isso é o `tsc` no `build`.

## Links

- [src/](./src/README.md)
