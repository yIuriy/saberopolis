# 0006 — Builds Android fora do caminho com acento; sem emulador

**Status:** Aceito

## Contexto
O projeto fica em `C:\Users\...\Programação\...`. O linker do NDK (via `clang.cmd`) não lê caminhos com acento ("cannot find version script"), e o Android Gradle Plugin recusa caminhos não-ASCII. A máquina tem pouca RAM livre e disco quase cheio, então emulador está fora.

## Decisão
- `scripts/android.mjs` define `CARGO_TARGET_DIR=C:/dev/saberopolis-target` (barras normais; contrabarras foram "comidas" no caminho) e completa `ANDROID_HOME`/`NDK_HOME`/`JAVA_HOME`.
- `android.overridePathCheck=true` em `gen/android/gradle.properties`.
- Testes em celular real via USB.

## Consequências
- Builds desktop continuam em `src-tauri/target`; Android em `C:/dev/saberopolis-target`.
- Alternativa definitiva: mover o projeto para um caminho sem acento.
