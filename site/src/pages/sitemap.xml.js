import { groups } from "../catalog.js";
export const GET = ({ site }) => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["/", "/studio/", "/icons/", "/ranks/", "/request/", ...groups.map((g) => g.path)].map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join("\n")}
</urlset>
`, { headers: { "Content-Type": "application/xml" } });
