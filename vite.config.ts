import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

import path from "path";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
    }),
    react(),
    tailwindcss(),
  ],
  optimizeDeps: {
    include: ["next-themes"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      shared: path.resolve(__dirname, "./src/shared"),
      pages: path.resolve(__dirname, "./src/pages"),
      app: path.resolve(__dirname, "./src/app"),
      modules: path.resolve(__dirname, "./src/modules"),
    },
  },
});
