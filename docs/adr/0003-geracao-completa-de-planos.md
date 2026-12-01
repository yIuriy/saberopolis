# 0003 — Planos de estudo gerados inteiros por padrão

**Status:** Aceito

## Contexto
A versão mobile estava planejada desde o início; no celular a conexão é intermitente e a IA pode faltar no meio de uma lição.

## Decisão
Modo padrão "tudo de uma vez": o esboço aparece em ~1 min e todas as lições são geradas em segundo plano e salvas. Opção "cada lição ao abrir" para gastar menos chamadas de API.

## Consequências
- Depois de gerado, o plano funciona offline e sincroniza entre aparelhos.
- Mais chamadas de API no início; fila com retentativa e pausa durante exercícios/conversa.
