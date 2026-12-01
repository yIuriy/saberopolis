# Modelo de dados

## localStorage (WebView)
A WebView guarda o localStorage por identificador do app (`com.appidiomas.desktop`). **Não mude o identificador** em `tauri.conf.json`: o progresso local de todo mundo some ([ADR 0001](../adr/0001-tauri-v2-js-puro.md)).

| Chave | Conteúdo |
|---|---|
| `progress` | `{ course, xp, streak, lastDay, done: {lessonId: true}, level: {en, de}, city, autoBuild, chatDay: {date, coins}, planMode: "full"|"lazy", theme, debug, savedAt }` |
| `plans` | lista de planos `{ id, title, level, goal, created, units: [{ id, title, lessons: [{ id, title, content? }] }] }` |
| `syncBase` | último estado combinado com a nuvem `{ progress, plans }` (base do merge) |
| `sb-…-auth-token` | sessão do Supabase (gerenciada pelo supabase-js) |

Migrações feitas no carregamento: `progress.lang` → `course`; várias cidades por idioma → uma só (`cityOf()`); provedor antigo "local"/modelos Gemini 2.x (`normalize()` em `ai.rs`).

## settings.json (Rust)
Em `app_config_dir()` (Windows: `%APPDATA%\com.appidiomas.desktop\settings.json`). Campos: `provider`, `key_<provedor>`, `model_<provedor>` para gemini, groq, openrouter, openai, claude. Texto simples.

## Supabase
```sql
public.saves (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,          -- { progress (sem campos LOCAL_ONLY), plans }
  rev bigint not null default 1, -- controle de concorrência otimista
  updated_at timestamptz not null default now()
)
-- RLS: auth.uid() = user_id; grant select, insert, update to authenticated
```
