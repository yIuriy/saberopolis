# Visão geral do sistema

## Peças
```
┌──────────────── App Tauri v2 (Windows / Android) ────────────────┐
│  WebView: frontend em JS puro (src/)                              │
│   main.js ── telas (cidade, lições, exercício, conversa, config)  │
│   lessons*.js / levels-*.js / placement.js ── conteúdo de idiomas │
│   plans.js ── planos de estudo + fila de geração                  │
│   city.js ── cidade (regras + pixel art em canvas)                │
│   ai.js ── prompts e validação de respostas da IA                 │
│   sync.js + sync-merge.js ── sincronização com Supabase           │
│        │ invoke()                                    │ fetch      │
│  Rust (src-tauri/src): lib.rs comandos, ai.rs HTTP   │            │
└────────┼─────────────────────────────────────────────┼────────────┘
         ▼                                             ▼
  Gemini / Groq / OpenRouter / OpenAI / Claude     Supabase (auth + tabela saves)
```

- **Frontend sem framework.** Cada tela é uma função `renderX()` que monta HTML em `#app` e liga os eventos. Estado global em `progress` (localStorage `progress`) e planos em `plans.js` (localStorage `plans`).
- **Rust só faz o que o navegador não deveria:** guardar as chaves de API (`settings.json` na pasta de config do app) e chamar as APIs de IA (sem CORS, chave fora do JS). Ver [api/tauri-commands.md](../api/tauri-commands.md).
- **Supabase é chamado direto do JS** (`@supabase/supabase-js`), com a chave publishable embutida no build via `.env`. A segurança vem do RLS da tabela. Ver [sync.md](sync.md).
- **Offline primeiro.** Idiomas são conteúdo embutido; planos de estudo são gerados inteiros de uma vez e salvos. Sem internet tudo funciona, menos IA e sincronização.

## Módulos (src/)
| Arquivo | Papel |
|---|---|
| `main.js` | Telas, seletor de curso, navegação por abas, progresso, moedas, tema, teste de nível, caixa de sincronização |
| `lessons.js`, `lessons-extra.js` | Curso A1 (unidades 1–5) de inglês e alemão |
| `levels-en.js`, `levels-de.js`, `levels-util.js` | A2–B2 em formato compacto (`L()`), lista `LEVELS` |
| `lessons-es.js`, `lessons-ru.js` | Cursos de espanhol e russo completos (A1–B2; russo com alfabeto) |
| `placement.js` | Banco de questões do teste de nível |
| `text.js` | Normalização/comparação de respostas por idioma e transliteração do russo |
| `plans.js` | Planos de estudo: armazenamento, fila de geração, pausa/retomada |
| `ai.js` | Prompts, normalização e checagem das respostas da IA |
| `city.js` | Eras, construções, economia (`COIN`), layout de ruas/lotes, desenho |
| `dialog.js` | `alertBox`, `confirmBox`, `promptBox` (substituem os diálogos nativos) |
| `sync.js`, `sync-merge.js` | Login, sincronização, merge de 3 vias |
| `style.css` | Design system "Pixel Cívico + Placa" (tokens em `:root`, tema claro/escuro, regras de celular) |

## Telas
Abas **Cidade · Lições · Conversa**, mais **Configurações** (subabas IA · Conta · Geral). Exercícios, teoria, teste de nível e "novo plano" ocupam a tela inteira.

## Design
"Pixel Cívico + Placa": só a cidade é pixel art; a interface usa placas de rua (Barlow Condensed), texto em Nunito Sans e o título em Silkscreen. Fontes embutidas via `@fontsource` (funcionam offline). Tema claro/escuro por `data-theme` no `<html>`. Telas estreitas/toque: alvos ≥ 44px, área segura (`env(safe-area-inset-*)`), `100dvh` para o teclado.
