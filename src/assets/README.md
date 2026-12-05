---
title: assets/
tags:
  - frontend
  - assets
aliases:
  - Recursos
---

# assets/

Ícones SVG importados pelo código.

| Arquivo | Usado em |
| :--- | :--- |
| `api_symbol.svg` | `ApiStatus` |
| `light_mode_symbol.svg` | `ToggleSwitch` (tema claro) |
| `dark_mode_symbol.svg` | `ToggleSwitch` (tema escuro) |

**Máscara CSS:** o SVG serve apenas de recorte (`mask`); a cor vem do `background-color`, o que permite trocá-la conforme o tema.

**`assets/` ou `public/`:** arquivos de `assets/` são processados pelo Vite; os de `public/` (como o `favicon.svg`) são copiados sem alteração.

## Links

- [Componentes](../components/README.md)