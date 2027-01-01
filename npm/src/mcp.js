// MCP server over stdio. stdout carries the protocol only; anything else goes to stderr.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { STYLES, find, groups, icons, isBold, readStudio, search, usage, version } from "./catalog.js";

const text = (t) => ({ content: [{ type: "text", text: t }] });
const json = (v) => text(JSON.stringify(v, null, 1));
const readOnlyHint = true;

export async function serve() {
  const server = new McpServer({ name: "kerincing", version }, {
    instructions: `Kerincing: ${icons.filter((i) => !i.name.endsWith("-simple")).length} icons that move and make a sound when pressed. Find one with search_icons, then get_icon for how to add it. For a dashboard or another work app, use the simple icons: add the word simple to the search (names end in -simple; an icon without such a version, for example clock, is simple already and takes the option bold), and use the style "line" or "solid" with sound off.`,
  });

  server.registerTool("search_icons", {
    description: "Search icons by what they show or do, in English (e.g. \"coffee\", \"bell\", \"lid opens\"). Leave query empty to list a group.",
    inputSchema: {
      query: z.string().default("").describe("Words to look for. Every word must match, so fewer words find more."),
      group: z.string().optional().describe("Only this group; see list_groups"),
      limit: z.number().int().min(1).max(100).default(20),
    },
    annotations: { readOnlyHint },
  }, ({ query, group, limit }) => {
    const hits = search(query, { group });
    return json({ total: hits.length, icons: hits.slice(0, limit) });
  });

  server.registerTool("list_groups", {
    description: "List the icon groups and how many icons each has.",
    annotations: { readOnlyHint },
  }, () => json(groups()));

  server.registerTool("get_icon", {
    description: "Get one icon: the command that adds it to a project, a usage example, and optionally its source.",
    inputSchema: {
      name: z.string().describe("Icon name from search_icons, e.g. \"coffee-cup\""),
      source: z.boolean().default(false).describe("Also return the icon's JavaScript source"),
    },
    annotations: { readOnlyHint },
  }, ({ name, source }) => {
    const icon = find(name);
    if (!icon) {
      const near = search(name, { limit: 5 }).map((i) => i.name);
      return { isError: true, ...text(`No icon named "${name}".${near.length ? ` Close: ${near.join(", ")}` : " Try search_icons."}`) };
    }
    const bold = isBold(name, icon), parts = [
      `${icon.label} (${icon.group}): ${icon.story}`,
      `Add it. This copies the icon and its runtime into ./kerincing; use --dir to change the folder:\nnpx kerincing@${version} add ${icon.name}`,
      `Use it (browser JavaScript, no framework needed):\n${usage(icon.name, undefined, { bold })}`,
      `React, Vue or Svelte: add --for react, --for vue or --for svelte to that command, and use the component it writes. For example:\n${usage(icon.name, "react", { bold })}`,
      `Styles: ${STYLES.join(", ")}. Other options: size (px), color (CSS color), sound and motion (true or false; with both off it is a still picture).`,
    ];
    if (icon.name.endsWith("-simple")) parts.push(`A simple icon, for the interface of an app: mount(element, icon, { style: "line", size: 24, sound: false }), or look="line" size={24} sound={false} on the component. It takes the color of the text around it. "solid" is the filled version of the same drawing.`);
    if (icon.also?.includes(`${icon.name}-simple`)) parts.push(`This icon is simple already, so it has no -simple version. In the interface of an app give it the line and the color of the simple icons with bold: mount(element, icon, { style: "line", size: 24, bold: true, sound: false }), or look="line" size={24} bold sound={false} on the component.`);
    if (source) parts.push(`Source of icons/${icon.name}.js:\n${readStudio(`icons/${icon.name}.js`)}`);
    return text(parts.join("\n\n"));
  });

  await server.connect(new StdioServerTransport());
}
