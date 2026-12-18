import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "shell",
      dts: false,
      // Enables cross-federation HMR: host shares its React Refresh runtime with remotes.
      dev: { remoteHmr: true },
      remotes: {
        carts: {
          type: "module",
          name: "carts",
          entry: "http://localhost:5001/remoteEntry.js",
        },
        products: {
          type: "module",
          name: "products",
          entry: "http://localhost:5002/remoteEntry.js",
        },
      },
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
        "react-router-dom": { singleton: true },
      },
    }),
  ],
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5000,
    strictPort: true,
  },
});
