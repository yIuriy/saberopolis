# Fluxo: release

Passo a passo em `docs/operations/releases.md`. Resumo para agentes:
1. Confirmar com o dono a nova versão; aumentar `version` em `src-tauri/tauri.conf.json`.
2. `npm test`.
3. Avisar antes de compilar. `npm run tauri build` e `npm run android:release` (em segundo plano; logs em `.work/release/`).
4. Verificar assinatura do APK (`apksigner verify --print-certs`).
5. Copiar para `releases/` com nomes sem acento. Não publicar em lugar nenhum sem pedido.
