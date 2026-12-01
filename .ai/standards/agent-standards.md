# Padrões para agentes

Como trabalhar neste repositório. O conhecimento do sistema está em `docs/`; aqui só o modo de operar.

## Comunicação com o dono do projeto
- Respostas curtas e diretas, em português; aponte riscos e alternativas em vez de concordar por padrão.
- Avise **antes** de qualquer passo que baixe muita coisa ou compile para Android (SDK/NDK, Gradle). Testes Android só em celular real via USB — nunca assuma emulador.
- Não faça commit/push sem pedido. Nunca publique nada externo (GitHub, lojas, mensagens) sem confirmação.

## Execução
- Leia só o necessário (busca direcionada > arquivo inteiro).
- Mudança visível na interface: confira no navegador (`npm run dev`) em tamanho desktop e mobile antes de dizer que está pronto. Lógica: `npm test`.
- Não mude o `identifier` do Tauri, ids de lição nem o formato de `progress` sem migração.
- Edições em massa por script: confira o resultado (escapes, acentos) e rode `node --check` nos JS alterados.

## Workspace
- Rascunhos, logs e saídas de build em `.work/<papel>/` (ex.: `.work/implementation/`, `.work/review/`) ou `.ai/scratch/`. Nada disso é dependência do projeto.
- Ao terminar: o que for conhecimento duradouro vai para `docs/` (ou ADR em `docs/adr/` se for decisão).

## Segredos
Nunca leia em voz alta, imprima ou commite: `.env`, `keystore.properties`, `*.jks`, chaves de API, `settings.json`. Mostre chaves só mascaradas (ex.: `gsk_…`).
