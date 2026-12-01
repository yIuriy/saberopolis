# AGENTS.md

Ponto de entrada para agentes de IA (Claude Code, Codex etc.). Curto de propósito: aponta para onde está o conhecimento.

## Antes de mexer no código
1. Leia `docs/architecture/system-overview.md` (o que é o app e como as peças se ligam).
2. Leia `docs/development/coding-standards.md` (convenções e armadilhas conhecidas).
3. Siga o fluxo certo em `.ai/workflows/` (feature, bugfix, conteúdo, release).
4. Regras de operação dos agentes: `.ai/standards/agent-standards.md`.

## Onde fica cada coisa
- `docs/` — conhecimento permanente do projeto (arquitetura, setup, API, operação, decisões/ADRs). Fonte da verdade.
- `.ai/` — como agentes trabalham aqui (workflows, padrões, prompts). Referencia `docs/`, não repete.
- `.work/` e `.ai/scratch/` — rascunho temporário (planos, análises, logs). Ignorados pelo git; podem sumir.
- `src/` (frontend JS), `src-tauri/` (Rust + projeto Android em `gen/android`), `tests/`, `scripts/`.

## Regras
- Trabalho temporário vai em `.work/<seu-papel>/` (ex.: `.work/implementation/`). Nunca dependa de arquivos temporários de outro agente.
- Não duplique documentação: atualize o doc existente em `docs/`.
- Descobriu algo que um próximo dev/agente precisa saber? Promova para `docs/`. Mudou uma decisão de arquitetura? Novo ADR em `docs/adr/`.
- Nunca leia, imprima ou commite segredos: `.env`, `keystore.properties`, chaves de API, a pasta `C:/Users/<user>/saberopolis-keys/`.
- Textos de interface e documentação em português do Brasil.
- Rode `npm test` antes de concluir mudanças em `src/sync-merge.js`, `src/lessons*.js`, `src/levels-*.js` ou `src/placement.js`.
