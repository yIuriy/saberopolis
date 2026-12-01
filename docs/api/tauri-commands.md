# Comandos Tauri (JS → Rust)

Definidos em `src-tauri/src/lib.rs`, chamados com `invoke()` de `@tauri-apps/api/core`. Permissões em `src-tauri/capabilities/default.json` (`core:default`, `core:window:allow-set-theme`).

| Comando | Argumentos | Retorno | Uso |
|---|---|---|---|
| `get_settings` | — | `Settings` | Lê chaves/modelos (tela de configurações) |
| `save_settings` | `settings: Settings` | `()` ou erro | Grava `settings.json` |
| `ai_status` | — | `{ mode, label }` | Estado da IA para o selo da tela (`offline` sem chave) |
| `test_key` | `provider, key` | nome do modelo usado, ou erro | Chamada mínima para validar uma chave antes de salvar |
| `ai_chat` | `system, user` | texto da resposta, ou erro | Toda chamada de IA do app (com fallback entre provedores) |

`Settings` (camelCase no JS): `provider` ("gemini" | "groq" | "openrouter" | "openai" | "claude"), `keyGemini`, `keyGroq`, `keyOpenrouter`, `keyOpenai`, `keyClaude`, `modelGemini`, `modelGroq` ("auto" permitido), `modelOpenrouter`, `modelOpenai`, `modelClaude`.

Detalhes de provedores e fallback: [architecture/ai.md](../architecture/ai.md).
