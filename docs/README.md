# Documentação do Saberópolis

Conhecimento permanente do projeto. Se a informação vai ser útil para o próximo dev ou agente, ela mora aqui.

## Mapa
- **architecture/** — como o sistema funciona
  - [system-overview.md](architecture/system-overview.md) — peças, fluxo de dados, módulos
  - [learning-content.md](architecture/learning-content.md) — cursos, níveis CEFR, teste de nível, exercícios, planos de estudo
  - [city.md](architecture/city.md) — eras, economia, construção automática, desenho
  - [ai.md](architecture/ai.md) — provedores, fallback, prompts
  - [sync.md](architecture/sync.md) — sincronização e merge de 3 vias
  - [data-model.md](architecture/data-model.md) — localStorage, settings.json, tabela no Supabase
- **development/** — como trabalhar no código
  - [setup.md](development/setup.md), [coding-standards.md](development/coding-standards.md), [android.md](development/android.md), [testing.md](development/testing.md)
- **api/** — [tauri-commands.md](api/tauri-commands.md)
- **operations/** — [releases.md](operations/releases.md), [supabase-setup.md](operations/supabase-setup.md)
- **adr/** — [decisões de arquitetura](adr/README.md)

## docs/ × .ai/ × .work/
| Pasta | Pergunta que responde | Vai para o git? |
|---|---|---|
| `docs/` | Como o sistema funciona? | sim |
| `.ai/` | Como um agente deve trabalhar neste repositório? (workflows, padrões, prompts) | sim, menos `scratch/`, `cache/`, `logs/` |
| `.work/` | Rascunho da tarefa atual (planos, análises, saídas temporárias) | não |

`.ai/` referencia `docs/` em vez de copiar. Quando algo de `.work/` vira conhecimento duradouro, é promovido para `docs/`.
