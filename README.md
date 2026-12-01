# Saberópolis

App de estudos com uma cidade em pixel art que cresce conforme você aprende. Desktop (Windows) e Android, feito com Tauri v2 + JavaScript puro.

- **Idiomas prontos:** inglês, alemão, espanhol e russo para falantes de português, do A1 ao B2 (47 lições cada), com teste de nível. No russo, dá para responder em letras latinas.
- **Planos de estudo:** a IA monta um curso sobre qualquer tema (teoria + exercícios), que depois funciona offline.
- **Cidade:** lições e conversas rendem moedas; a cidade passa por 8 eras, da Aldeia à Colônia Espacial.
- **Conversa com IA:** correção de frases no idioma ou tutor do tema.
- **Sincronização:** progresso, cidade e planos entre PC e celular (Supabase).
- **IA só online:** Gemini, Groq, OpenRouter (com planos grátis), ChatGPT ou Claude, com a chave de cada um.

> ⚠️ **Conteúdo gerado com IA.** As lições de idiomas, o teste de nível e os planos de estudo foram gerados com inteligência artificial e **não foram revisados por professores, falantes nativos ou especialistas**. Podem conter erros; use como apoio, não como fonte única.

## Começar

```powershell
npm install
.\dev.ps1
```

Requisitos e detalhes: [docs/development/setup.md](docs/development/setup.md). Celular: [docs/development/android.md](docs/development/android.md). Gerar instaladores e APK: [docs/operations/releases.md](docs/operations/releases.md).

## Documentação

Tudo em [`docs/`](docs/README.md):

| Área | Conteúdo |
|---|---|
| [Arquitetura](docs/architecture/system-overview.md) | visão geral, cidade, conteúdo e níveis, IA, sincronização, modelo de dados |
| [Desenvolvimento](docs/development/setup.md) | setup, padrões de código, Android, testes |
| [API](docs/api/tauri-commands.md) | comandos Tauri (JS ↔ Rust) |
| [Operação](docs/operations/releases.md) | releases, assinatura, Supabase |
| [Decisões (ADRs)](docs/adr/README.md) | por que as coisas são como são |

Agentes de IA: comecem por [AGENTS.md](AGENTS.md).

## Privacidade

Chaves de API ficam só no aparelho (`settings.json` na pasta de configuração do app, em texto simples) e nunca vão para a nuvem. Na nuvem (Supabase) ficam apenas progresso, cidade e planos, protegidos por regras de acesso por usuário.
