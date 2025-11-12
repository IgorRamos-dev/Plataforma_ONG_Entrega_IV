# Estratégia de Branching: GitFlow (implementação sugerida)

Branches principais:
- `main` — código em produção (tagged releases).
- `develop` — integração de features; base para releases.
Branches de apoio:
- `feature/*` — desenvolvimento de novas features. Ex: `feature/login`.
- `release/*` — preparação para release. Ex: `release/1.2.0`.
- `hotfix/*` — correções críticas aplicadas diretamente em `main`.

Fluxo resumido:
1. Criar `feature/*` a partir de `develop`.
2. Fazer commits semânticos (ex.: `feat: adicionar formulário de contato`).
3. Abrir PR para `develop`.
4. Quando pronto para release, criar `release/x.y.z` a partir de `develop`.
5. Merge `release/x.y.z` em `main` e `develop`; tag `vX.Y.Z` em `main`.
6. Para bugs em produção, usar `hotfix/*` a partir de `main`.

Exemplos de commits semânticos:
- `feat(login): adicionar login com OAuth`
- `fix(api): corrigir timeout na rota /users`
- `chore(deps): atualizar dependências`
- `docs(readme): atualizar instruções de deploy`
- `refactor(ui): separar componente Header`

Releases e versionamento:
- Use SemVer: MAJOR.MINOR.PATCH
- Adote changelog gerado a partir das mensagens de commit (ex.: Conventional Commits + release-drafter ou semantic-release).
