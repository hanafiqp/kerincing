// A short guide for language models (llmstxt.org).
import { groups, questions, summary } from "../catalog.js";
import { guide } from "../guide.js";
export const GET = ({ site }) => new Response(`# Kerincing Icons

> ${summary}

${guide}

## Questions

${questions.slice(1).map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}

## Pages

- [Home](${site}): what it is, with examples
- [Studio](${new URL("studio/", site)}): try every icon, style, color and tone, and copy the code
- [Most played icons](${new URL("ranks/", site)})
- [Request an icon](${new URL("request/", site)})
- [npm package](https://www.npmjs.com/package/kerincing): the command line tool and the MCP server
- [Source code](https://github.com/hanafiqp/kerincing): MIT license
- [Every icon by name](${new URL("llms-full.txt", site)}): plain text

## Icons by group

${groups.map((g) => `- [${g.name}](${new URL(g.path, site)}): ${g.icons.length} icons`).join("\n")}
`);
