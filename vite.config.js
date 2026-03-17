import { defineConfig } from "vite";

export default defineConfig({
  plugins: [],
  server: {
    port: 3000,
    open: true,
    host: true,
    strictPort: false,
  },
  preview: {
    port: 4173,
    open: true,
    host: true,
    strictPort: false,
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          "babylon-core": ["@babylonjs/core"],
          "babylon-loaders": ["@babylonjs/loaders"],
          "babylon-materials": ["@babylonjs/materials"],
          "babylon-gui": ["@babylonjs/gui"],
        },
      },
    },
  },
  optimizeDeps: {
    exclude: ["@babylonjs/core", "@babylonjs/loaders"],
  },
  // Env vars prefixed with VITE_ are exposed to client code:
  //   VITE_API_URL, VITE_AUTH_URL, VITE_WS_URL,
  //   VITE_OBJECTSTORE_URL, VITE_DISCORD_CLIENT_ID
  envPrefix: "VITE_",
});
