# 0004 — Supabase para sincronização, com merge de 3 vias

**Status:** Aceito

## Contexto
Uso pessoal e com amigos, PC + celular, progresso precisa sincronizar. Sem servidor próprio e sem custo. "Última gravação vence" perderia lições feitas offline em outro aparelho.

## Decisão
Supabase (plano grátis): uma linha por usuário em `saves` (JSON + `rev`), protegida por RLS, acessada direto do app com a chave publishable. Merge de 3 vias usando o último estado sincronizado como base, com regras por campo (união de lições, soma de ganhos, mais recente para o resto) e gravação otimista por `rev`.

## Consequências
- Nada se perde em uso normal offline/online; conflitos raros em planos editados nos dois lados.
- Plano grátis pausa após 7 dias sem acesso; envio de e-mail embutido é muito limitado (ver ADR 0005).
- Chaves de API, tema e curso aberto ficam fora da nuvem.
