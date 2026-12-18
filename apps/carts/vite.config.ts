
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "carts",
      filename: "remoteEntry.js",
      dts: false,
      dev: { remoteHmr: true },

      exposes: {
        "./CartsApp": "./src/App.tsx",
      },

      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
        "react-router-dom": { singleton: true },
      },
    })    
  ],

  server: {
    port: 5001,
    strictPort: true,
    origin: "http://localhost:5001",
    cors: true,

    watch: {
      usePolling: true,
    },

    hmr: {
      host: "localhost",
      clientPort: 5001,
    },

    fs: {
      allow: ["../.."],
    },
  },
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
