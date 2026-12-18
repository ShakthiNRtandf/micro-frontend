
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "products",
      filename: "remoteEntry.js",
      dts: false,
      // Enables cross-federation HMR: serves the /@react-refresh proxy to the host.
      dev: { remoteHmr: true },

      exposes: {
        "./ProductsApp": "./src/App.tsx",
      },

      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
        "react-router-dom": { singleton: true },
      },
    }),
  ],

  server: {
    port: 5002,
    strictPort: true,
    origin: "http://localhost:5002",
    cors: true,

    watch: {
      usePolling: true,
    },

    hmr: {
      host: "localhost",
      clientPort: 5002,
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
