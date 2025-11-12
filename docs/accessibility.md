# Acessibilidade (WCAG 2.1 Nível AA) — Implementação e Checklist

Objetivos obrigatórios:
- Navegação por teclado em todos os componentes.
- Estrutura semântica (uso correto de header, nav, main, footer, landmark roles).
- Contraste mínimo de 4.5:1 para texto normal.
- Suporte para leitores de tela (aria-labels, roles, meaningful semantics).
- Versão de alto contraste e modo escuro.

Checklist de implementação:
- [ ] Todos os elementos interativos são `focusable` (a, button, input, select, textarea ou tabindex).
- [ ] Ordem de tabulação lógica (document order).
- [ ] Foco visível e personalizado (`:focus`).
- [ ] Atalhos de teclado e manejadores `keydown`/`keyup` para componentes complexos.
- [ ] Elementos informativos com roles e `aria-*` apropriados.
- [ ] Formulários com labels associados (`for` + `id`).
- [ ] Imagens com `alt` úteis; decorativas com `alt=""`.
- [ ] Testar com leitor de tela (NVDA, VoiceOver).
- [ ] Testar contraste com ferramentas (WCAG Contrast Checker).

Arquivos auxiliares:
- `src/a11y/focusManager.js` — utilitário para gerenciar foco e trap focus.
- `src/styles/high-contrast.css` — estilo de alto contraste.
- `src/styles/dark-mode.css` — regras para modo escuro acessível.

Orientações rápidas para desenvolvedores:
- Prefira elementos nativos (button, a) a divs com handlers.
- Não use `display:none` para conteúdos que leitores de tela devam acessar.
- Use `aria-live` para notificações dinâmicas.
