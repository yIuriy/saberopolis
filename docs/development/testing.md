# Testes

```powershell
npm test
```
Usa o executor nativo do Node (`node --test`), sem dependências. Arquivos em `tests/`:
- `sync-merge.test.mjs` — regras do merge de 3 vias (união de lições, soma de XP/moedas, campos só do aparelho, sem base, planos apagados).
- `text.test.mjs` — comparação de respostas por idioma (acentos no espanhol, ё e letras latinas no russo).
- `content.test.mjs` — conteúdo (todos os idiomas de `COURSES`): ids únicos, todos os níveis presentes, vocabulário e frases bem formados, teste de nível com 4 opções distintas.

## O que não tem teste automatizado
Telas e interação (cidade, gestos, exercícios) são conferidas manualmente: no navegador (`npm run dev`, com o mock de `__TAURI_INTERNALS__` de [setup.md](setup.md)), no app desktop e no celular via USB. Para celular, use o modo de viewport mobile do navegador antes de compilar.
