import { groups, summary } from "../catalog.js";
export const GET = () => new Response(`# Kerincing Icons: every icon

> ${summary}

Each line has the name to use with \`npx kerincing add <name>\`, then what the icon does when it plays.

${groups.map((g) => `## ${g.name}\n\n${g.icons.map((i) => `- ${i.name}: ${i.label}. ${i.story}`).join("\n")}`).join("\n\n")}
`);
