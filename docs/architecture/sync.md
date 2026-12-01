# Sincronização

Progresso, cidade e planos entre aparelhos, via Supabase ([ADR 0004](../adr/0004-supabase-e-merge-de-3-vias.md), [ADR 0005](../adr/0005-login-email-e-senha.md)).

## Fluxo (`src/sync.js`)
1. Login com e-mail e senha (`signInWithPassword` / `signUp`; "Confirm email" desligado no projeto).
2. `run()`: lê a linha do usuário em `saves` → junta com o estado local usando a **base** (último estado combinado, localStorage `syncBase`) → grava se mudou → aplica localmente se mudou.
3. Gravação otimista: `update … where rev = <lido>`. Se outro aparelho gravou no meio (0 linhas), lê de novo e junta outra vez (até 3 tentativas). Primeira gravação usa `insert` (conflito `23505` = outro aparelho criou antes).
4. Gatilhos: abrir o app, foco da janela, `online`, 4 s após cada salvamento (`store.save` e evento `plans-saved`), botão "Sincronizar agora".

## Merge de 3 vias (`src/sync-merge.js`)
Por campo: se só um lado mudou em relação à base, vale esse lado. Se os dois mudaram:
| Campo | Regra |
|---|---|
| `done` | união (lição feita em qualquer aparelho conta) |
| `xp` | base + ganho de cada lado (sem base: maior valor) |
| `city` | construções do lado mais recente; `coins` = base + delta de cada lado (sem base: as do mais recente) |
| `streak`/`lastDay` | lado com `lastDay` mais recente |
| `level` | junta idiomas; no mesmo idioma, o mais recente |
| `chatDay` | mesmo dia: maior; dia diferente: o mais novo |
| demais | lado com `savedAt` mais recente |
| planos | por id; apagado de um lado e intocado no outro → some; mudado nos dois → `updatedAt`/`created` mais novo |

Só do aparelho (`LOCAL_ONLY`): `theme`, `debug`, `course`. Chaves de API nunca saem do aparelho.

**Sem base** (primeira sincronização do aparelho ou depois de sair da conta) os conflitos usam máximo em vez de soma, para não contar XP/moedas duas vezes.

## Limitações
- Plano editado nos dois aparelhos antes de sincronizar: vence o mais recente.
- Sincronização no meio da geração de um plano pode descartar a lição em geração (é refeita depois).
- Supabase grátis pausa após 7 dias sem acesso.
- Erro `PGRST002` ("could not query the database for the schema cache") = API de dados do Supabase sem conseguir ler o banco; resolver com `notify pgrst, 'reload schema';` ou reiniciando o projeto (ver [operations/supabase-setup.md](../operations/supabase-setup.md)).
