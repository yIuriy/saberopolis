# Padrões de código

## Geral
- JavaScript puro (ES modules), sem framework e sem TypeScript. Rust só no que precisa ficar fora da WebView (chaves, HTTP de IA).
- Interface, comentários e docs em **português do Brasil**. Comentários explicam o porquê, não o óbvio.
- Mudanças mínimas e no lugar certo; não crie abstração para um uso só.

## Frontend
- Telas: `renderX(body|...)` monta `innerHTML` e liga eventos logo depois. Todo texto vindo de usuário/IA passa por `esc()`.
- Estado: altere `progress` e chame `store.save(progress)` (marca `savedAt` e agenda sincronização). Para gravar sem disparar sincronização: `store.save(p, { quiet: true })`.
- Planos: altere via funções de `plans.js` e `plans.save()` (dispara `plans-saved`).
- Diálogos: use `alertBox` / `confirmBox` / `promptBox` de `dialog.js`, nunca `alert`/`confirm` nativos.
- CSS: use os tokens do design system (`--noite`, `--superficie`, `--sucesso`…). Regras novas de celular entram nos blocos `@media (pointer: coarse), (max-width: 520px)`. Alvos de toque ≥ 44px.
- Texto do usuário em `<textarea>`/`<input>` com `font-size` ≥ 16px no celular (evita zoom).

## Conteúdo
- IDs de lição são permanentes (o progresso depende deles). Novas lições: novo id, nunca reaproveitar.
- Frases: `[pt, respostaPrincipal, ...alternativasAceitas]`. Prefira mais alternativas a reprovar respostas certas.

## Armadilhas conhecidas
- Hash de cor na cidade: use `>>>` (com `>>` vira negativo).
- Não mude `identifier` em `tauri.conf.json` (perde o localStorage de todos).
- Caminho do projeto tem acento: builds Android usam `CARGO_TARGET_DIR=C:/dev/saberopolis-target` (via `scripts/android.mjs`). Use barras normais nesse caminho.
- Scripts Python que escrevem JS: cuidado com escapes (`\b`, `\S`) virando caracteres de controle.
- `getCurrentWindow().setTheme` não existe no Android: sempre em `try/catch`.

## Segredos
Nunca commitar: `.env`, `keystore.properties`, `*.jks`, chaves de API. A chave publishable do Supabase é pública por design; a `secret`/`service_role` nunca entra no app.
