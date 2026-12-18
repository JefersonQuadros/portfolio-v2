import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" faz o site funcionar em qualquer lugar (GitHub Pages, pasta, etc.)
export default defineConfig({
  base: "./",
  plugins: [react()],
});
