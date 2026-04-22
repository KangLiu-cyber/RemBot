import { defineConfig } from "vite";

const isTauriDebug = process.env.TAURI_ENV_DEBUG === "true";
const isWindows = process.env.TAURI_ENV_PLATFORM === "windows";

export default defineConfig({
  clearScreen: false,
  server: {
    host: "0.0.0.0",
    port: 1420,
    strictPort: true,
  },
  envPrefix: ["VITE_", "TAURI_"],
  build: {
    minify: isTauriDebug ? false : "esbuild",
    sourcemap: isTauriDebug,
    target: isWindows ? "chrome105" : "safari13",
  },
});
