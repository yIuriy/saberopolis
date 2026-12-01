# 0008 — Níveis CEFR e teste de nível offline

**Status:** Aceito

## Contexto
Os cursos de idioma tinham 14 lições básicas. Era preciso um curso completo, com frases completas no fim, e saber de onde cada pessoa deve começar.

## Decisão
Organizar os cursos em A1–B2 (campo `level` na unidade) e criar um teste de nível embutido: 6 questões de múltipla escolha por nível, aprovação com 4, para no primeiro nível reprovado. Lições abaixo ficam liberadas.

## Consequências
- Funciona sem IA e é rápido (≤ 24 questões).
- Resultado grosseiro: não mede escrita/fala. Possível evolução: etapa de tradução corrigida pela IA quando houver chave.
- Conteúdo escrito sem revisão de falante nativo (alemão B2 é o ponto mais sensível).
