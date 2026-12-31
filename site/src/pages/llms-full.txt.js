import { groups, simple, summary } from "../catalog.js";
export const GET = ({ site }) => new Response(`# Kerincing Icons: every icon

> ${summary}

How to use them, with the props: [llms.txt](${new URL("llms.txt", site)}).

Each line has the name to use with \`npx kerincing add <name>\`, then what the icon does when it plays. The ${simple} names that end in -simple are bold, simple drawings for the interface of an app.

${groups.map((g) => `## ${g.name}\n\n${g.icons.map((i) => `- ${i.name}: ${i.label}. ${i.story}`).join("\n")}`).join("\n\n")}
`);
