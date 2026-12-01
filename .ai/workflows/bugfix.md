# Fluxo: correção de bug

1. Reproduzir (navegador, app desktop ou celular). Coletar evidência: console, `adb logcat -s Tauri/Console`, resposta da API.
2. Achar a causa, não o sintoma. Erros do Supabase/IA: testar a API direto antes de mexer no app.
3. Corrigir na camada mais estreita; adicionar teste em `tests/` se for lógica pura.
4. Conferir que o comportamento ao redor não mudou.
5. Se a causa for uma armadilha recorrente, registrar em `docs/development/coding-standards.md` (seção Armadilhas).
