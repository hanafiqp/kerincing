import { groups, summary } from "../catalog.js";
export const GET = ({ site }) => new Response(`# Kerincing Icons: every icon

> ${summary}

How to use them, with the props: [llms.txt](${new URL("llms.txt", site)}).

Each line has the name to use with \`npx kerincing add <name>\`, then what the icon does when it plays. The names that end in -simple are bold, simple drawings for the interface of an app. An icon without one, such as clock, is simple already: the option bold gives it the same line.

${groups.map((g) => `## ${g.name}\n\n${g.icons.map((i) => `- ${i.name}: ${i.label}. ${i.story}`).join("\n")}`).join("\n\n")}
`);
