import { defineConfig } from "astro/config";
import { icons } from "./icons-plugin.js";

export default defineConfig({
  site: "https://kerincing.vercel.app", // canonical links, the sitemap and link previews use it
  output: "static",
  devToolbar: { enabled: false },
  vite: { plugins: [icons()], server: { fs: { allow: [".."] } } }, // the icons live one level up, in studio/
});
