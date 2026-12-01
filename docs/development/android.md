# Android

Projeto gerado por `tauri android init` em `src-tauri/gen/android` (versionado). Identificador `com.appidiomas.desktop`, minSdk 24.

## Ambiente (já configurado nesta máquina)
- Android Studio + SDK em `%LOCALAPPDATA%\Android\Sdk` (platform-tools, build-tools 36, NDK 28).
- Variáveis de usuário: `ANDROID_HOME`, `NDK_HOME`, `JAVA_HOME` (Java do Android Studio, `jbr`).
- Alvos Rust: `rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android`.
- Sem emulador: testes no celular real via USB ([ADR 0006](../adr/0006-builds-android-fora-do-caminho-com-acento.md)).

`scripts/android.mjs` preenche essas variáveis se faltarem e define `CARGO_TARGET_DIR=C:/dev/saberopolis-target`, porque o linker do NDK não aceita o acento de "Programação". O Gradle tem `android.overridePathCheck=true` pelo mesmo motivo.

## Rodar no celular
1. Opções do desenvolvedor → Depuração USB; conectar e aceitar no aparelho.
2. PC e celular na mesma rede Wi-Fi (o modo dev carrega a página do PC); permitir o Node no firewall (rede privada).
3. `npm run android:dev`. Conferir o aparelho: `adb devices`.

O Vite escuta em `TAURI_DEV_HOST` (IP do PC) quando o Tauri o define — ver `vite.config.js`. Enquanto isso, `localhost:1421` fica livre; para rodar o desktop junto apontando para o mesmo servidor:
```powershell
npx tauri dev --config '{\"build\":{\"beforeDevCommand\":\"\",\"devUrl\":\"http://<IP-do-PC>:1421\"}}'
```

## Logs e print
```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" logcat -s Tauri/Console
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" exec-out screencap -p > tela.png
```

## Pegadinhas
- APK de depuração e APK final usam chaves diferentes: para trocar um pelo outro no aparelho, desinstale antes.
- Chaves de API não sincronizam: adicione no celular em Configurações → IA.
