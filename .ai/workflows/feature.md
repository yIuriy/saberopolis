# Fluxo: nova funcionalidade

1. Ler `docs/architecture/system-overview.md` e o doc da área (city, learning-content, ai, sync, data-model).
2. Ler `docs/development/coding-standards.md`.
3. Plano curto em `.work/implementation/plan.md` (o que muda, arquivos, como testar). Dúvida de produto: perguntar antes de codar.
4. Implementar no lugar certo, com o mínimo de código. Estado novo em `progress`? Considerar migração e o merge em `src/sync-merge.js`.
5. Testar: `npm test`; navegador (`npm run dev`) em desktop e viewport mobile; Android se mexer em toque/teclado/Rust.
6. Atualizar `docs/` (e ADR se for decisão de arquitetura). Remover rascunhos que não servem mais.
