import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";

const iconIndex = fileURLToPath(new URL("../studio/icons/index.js", import.meta.url));

export default defineConfig({
  output: "static",
  vite: {
    // The studio page is one level up from this project.
    server: { fs: { allow: [".."] } },
    build: { target: "esnext" }, // studio/app.js uses top-level await
    plugins: [
      {
        // studio/app.js asks for icons/bundle.js, which only `kerincing serve` makes.
        // Here Vite does the bundling, so point it at the plain index.
        name: "kerincing-icon-bundle",
        enforce: "pre",
        resolveId: (id) => (id.endsWith("/icons/bundle.js") ? iconIndex : null),
      },
    ],
  },
});
