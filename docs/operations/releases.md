# Releases

## Antes de gerar
1. Aumente `"version"` em `src-tauri/tauri.conf.json` (o Android deriva o `versionCode` dela; sem aumentar, não instala por cima).
2. Confira que `.env` tem as chaves do Supabase (elas vão embutidas no build).
3. `npm test`.

## Windows
```powershell
npm run tauri build
```
Saída em `src-tauri/target/release/bundle/`: `nsis/Saberópolis_<versão>_x64-setup.exe` (recomendado) e `msi/…_pt-BR.msi`. Sem certificado de assinatura de código: o SmartScreen avisa ("Mais informações → Executar assim mesmo").

## Android
```powershell
npm run android:release
```
Saída: `src-tauri/gen/android/app/build/outputs/apk/universal/release/app-universal-release.apk` (só ARM64, ~8 MB). Instalar: enviar o arquivo e permitir "fontes desconhecidas".

### Assinatura
- Chave: `C:/Users/<user>/saberopolis-keys/saberopolis-release.jks`, alias `saberopolis`. Senha em `keystore.properties` (na mesma pasta e copiado para `src-tauri/gen/android/`, ignorado pelo git).
- `app/build.gradle.kts` lê `keystore.properties`; sem ele, o release sai sem assinatura (não instala).
- **Faça backup da pasta `saberopolis-keys`.** Perder a chave = nenhuma atualização instala por cima; cada pessoa precisa desinstalar e instalar de novo.
- Conferir: `apksigner verify --print-certs <apk>` (build-tools).

## Distribuição
Copie os arquivos finais para `releases/` (ignorada pelo git) com nomes sem acento, ex.: `Saberopolis-0.1.0-windows-setup.exe`, `Saberopolis-0.1.0-android.apk`. Uso atual: pessoal e amigos, sem lojas ([ADR 0007](../adr/0007-distribuicao-fora-das-lojas.md)).
