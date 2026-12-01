# IA

Só online ([ADR 0002](../adr/0002-ia-somente-online.md)). Chamadas HTTP em `src-tauri/src/ai.rs`; prompts e validação em `src/ai.js`.

| Provedor | Grátis? | Modelo padrão | Observações |
|---|---|---|---|
| Gemini | sim, com limites | `gemini-flash-lite-latest` | cai para ele em 404/429/503/timeout; ignora partes "thought" |
| Groq | sim, com limites | `auto` | lista os modelos da conta e escolhe por preferência (cache em memória) |
| OpenRouter | modelos grátis | `openrouter/free` | header `X-Title: Saberopolis` |
| OpenAI | não | `gpt-4o-mini` | compatível; refaz sem `response_format` se o modelo recusar |
| Claude | não | `claude-opus-5-5` | |

- **Fallback:** `chat()` tenta o provedor principal e depois os outros que têm chave.
- **Detecção de chave** pelo formato (`AIza`/`AQ.` Gemini, `gsk_` Groq, `sk-or-` OpenRouter, `sk-ant-` Claude, `sk-` OpenAI). Ao testar uma chave nova, o status só vale se ela for salva.
- **Respostas em JSON**, validadas em `ai.js`. JSON inválido ou falha: o app segue sem IA (sem travar a tela).
- Correção da conversa: "correto" é decidido comparando a frase com a versão corrigida, não pelo que o modelo diz (evita contradições).
- Chaves ficam só no aparelho e nunca são sincronizadas.
