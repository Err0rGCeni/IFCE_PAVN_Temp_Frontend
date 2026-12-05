---
title: styles/
tags:
  - frontend
  - css
aliases:
  - Estilos
---

# styles/

Estilos globais, em `global.css`. Os estilos de cada componente ficam em seus próprios arquivos `*.module.css`.

| Seção | Função |
| :--- | :--- |
| Tema claro e escuro | Variáveis de cor (`--bg`, `--surface`, `--text`...) |
| Base | Fonte, fundo e centralização do `body` |
| Raiz | Faz o `#root` ocupar a largura disponível |

## Conceitos

- **Variáveis CSS:** o valor é definido uma vez e lido com `var(--text)`. O atributo `data-theme="dark"` no `<html>` troca as cores.
- **Flexbox e largura:** com `align-items: center` no `body`, um filho sem largura definida encolhe até o tamanho do conteúdo. Por isso o `#root` usa `width: 100%`.

## Links

- [Componentes](../components/README.md)
- [Hooks](../hooks/README.md)