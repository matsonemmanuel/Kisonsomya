
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import babel from "@rolldown/plugin-babel";
import { reactCompilerPreset } from "@vitejs/plugin-react";

export default defineConfig({
  base: "/",

  plugins: [
    tailwindcss(),
    react(),

    babel({
      presets: [reactCompilerPreset()],
    }),
  ],
});
