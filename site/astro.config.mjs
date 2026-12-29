import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  redirects: { "/studio": "/#icons" }, // the icon browser used to be its own page
  vite: { server: { fs: { allow: [".."] } } }, // the icons live one level up, in studio/
});
