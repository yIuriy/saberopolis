# Fluxo: conteúdo de idiomas

1. Ler `docs/architecture/learning-content.md`.
2. Lições novas: ids novos e sequenciais (`en-17-1`…), nunca reaproveitar. Unidade com `level` correto.
3. Use o helper `L()` de `src/levels-util.js`. Vocabulário com 6 pares; 4 frases com alternativas aceitas.
4. Inglês e alemão andam juntos (mesmos temas e ids paralelos).
5. Teste de nível: questões em `src/placement.js`, 4 opções distintas, a 1ª é a correta.
6. `npm test` (ids únicos, formato, níveis). Prompt de apoio: `.ai/prompts/lesson-content.md`.
