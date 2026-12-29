// A short guide for language models (llmstxt.org).
import { groups, questions, styles, summary, tones } from "../catalog.js";
export const GET = ({ site }) => new Response(`# Kerincing Icons

> ${summary}

- Styles: ${styles.join(", ")}
- Tones: ${tones.join(", ")}

## Use

\`\`\`sh
npx kerincing search coffee
npx kerincing add coffee-cup               # plain HTML and JavaScript
npx kerincing add coffee-cup --for react   # or vue, or svelte
claude mcp add kerincing -- npx -y kerincing mcp
\`\`\`

\`\`\`jsx
import coffeeCup from "./kerincing/icons/coffee-cup.js";
import { Kerincing } from "./kerincing/Kerincing.jsx";

<Kerincing icon={coffeeCup} look="fun" size={48} />
\`\`\`

## Questions

${questions.slice(1).map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}

## Pages

- [Home](${site}): what it is, with examples
- [Studio](${new URL("studio/", site)}): try every icon, style, color and tone, and copy the code
- [Most played icons](${new URL("ranks/", site)})
- [Request an icon](${new URL("request/", site)})
- [npm package](https://www.npmjs.com/package/kerincing): the command line tool and the MCP server
- [Every icon by name](${new URL("llms-full.txt", site)}): plain text

## Icons by group

${groups.map((g) => `- [${g.name}](${new URL(g.path, site)}): ${g.icons.length} icons`).join("\n")}
`);
