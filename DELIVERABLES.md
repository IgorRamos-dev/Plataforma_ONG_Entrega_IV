# Manifesto da Entrega

Arquivos adicionados:
- docs/gitflow.md
- docs/accessibility.md
- docs/production_optimization.md
- src/a11y/focusManager.js
- src/styles/high-contrast.css
- src/styles/dark-mode.css
- .github/workflows/ci-build.yml
- .github/release-drafter.yml

Como validar:
1. Ver o histórico de commits no GitHub (aplicar GitFlow localmente).
2. Executar `npm ci` e `npm run build` (ou ajustar para o bundler do projeto).
3. Testar contraste, teclado e leitores de tela conforme `docs/accessibility.md`.
