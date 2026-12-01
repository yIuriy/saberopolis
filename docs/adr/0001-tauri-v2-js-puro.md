# 0001 — Tauri v2 + JavaScript puro

**Status:** Aceito

## Contexto
App de estudo desktop que depois iria para o celular. Precisava ser leve, funcionar offline e guardar chaves de API fora da página.

## Decisão
Tauri v2 com frontend em JavaScript puro (Vite, sem framework) e Rust apenas para configurações e chamadas HTTP de IA. O identificador `com.appidiomas.desktop` foi mantido mesmo após o app virar "Saberópolis".

## Consequências
- Instalador de ~2–3 MB e um código só para Windows e Android.
- Sem framework: telas são funções que montam HTML; exige disciplina (ver coding-standards).
- O identificador não pode mudar: a WebView guarda o localStorage por ele.
