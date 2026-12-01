import { defineConfig } from "vite";

// No celular (tauri android dev), o Tauri informa o IP do PC em TAURI_DEV_HOST:
// o Vite passa a escutar na rede para o aparelho conseguir carregar a página.
const host = process.env.TAURI_DEV_HOST;

// Porta fixa: o Tauri aponta para ela em src-tauri/tauri.conf.json (devUrl).
export default defineConfig({
  clearScreen: false,
  server: {
    port: 1421,
    strictPort: true,
    host: host || false,
    hmr: host ? { protocol: "ws", host, port: 1422 } : undefined,
    watch: { ignored: ["**/src-tauri/**"] },
  },
  build: {
    target: "es2022",
    outDir: "dist",
  },
});
