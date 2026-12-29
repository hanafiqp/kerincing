import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  devToolbar: { enabled: false },
  vite: { server: { fs: { allow: [".."] } } }, // the icons live one level up, in studio/
});
