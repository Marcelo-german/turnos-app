import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// 1. Agregamos el plugin de Tailwind junto al de React
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
