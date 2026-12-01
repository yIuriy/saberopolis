# Setup de desenvolvimento (Windows)

## Requisitos
- Node.js (LTS) e npm
- Rust (rustup, toolchain MSVC) + Visual Studio Build Tools (C++)
- WebView2 (já vem no Windows 11)
- Para Android: ver [android.md](android.md)

## Rodar
```powershell
npm install
.\dev.ps1          # = npm run tauri dev, garantindo o cargo no PATH
```
Vite na porta fixa **1421** (`strictPort`). Mudanças em `src/` recarregam sozinhas; mudanças em Rust/capabilities recompilam o app.

## Variáveis (.env)
Copie `.env.example` para `.env` (ou `.env.local`) e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (chave **publishable**). Sem elas o app funciona; só a sincronização fica desligada. O Vite só lê o arquivo ao iniciar. Passo a passo: [operations/supabase-setup.md](../operations/supabase-setup.md).

## Scripts (package.json)
| Script | O que faz |
|---|---|
| `npm run dev` | só o Vite (navegador; sem Tauri, `invoke` falha) |
| `npm run tauri dev` | app desktop em modo dev |
| `npm run tauri build` | instaladores Windows (NSIS + MSI) |
| `npm test` | testes de lógica (merge da sincronização, conteúdo) |
| `npm run android:dev` | app no celular via USB, com recarga |
| `npm run android:apk` | APK de depuração (ARM64) |
| `npm run android:release` | APK final assinado (ARM64) |

## Testar no navegador
`npm run dev` e abra `http://localhost:1421`. Para telas que chamam o Rust, simule no console:
```js
window.__TAURI_INTERNALS__ = { invoke: async (c) => c === "get_settings" ? { provider: "gemini" } : null, transformCallback: () => 0 };
```
