#!/usr/bin/env node
import { existsSync } from "node:fs";
import { parseArgs } from "node:util";
import { groups, search, usage, version } from "../src/catalog.js";

const HELP = `kerincing ${version}: icons that move and make a sound

  kerincing add <name...>    copy icons and their runtime into ./kerincing
      --dir <folder>         copy somewhere else
      --for <framework>      add a component too: react, vue or svelte
      --ts                   add types too; on by itself in a folder with a tsconfig.json
      --force                overwrite files you changed
  kerincing search <words>   find icons
  kerincing list [group]     list the groups, or the icons in one group
  kerincing mcp              run the MCP server (for coding agents)`;

const print = (icons) => {
  const w = Math.max(...icons.map((i) => i.name.length));
  for (const i of icons) console.log(`${i.name.padEnd(w)}  ${i.story}`);
};
const fail = (message) => { console.error(message); process.exitCode = 1; };

async function main() {
  const { values, positionals: [command, ...rest] } = parseArgs({
    allowPositionals: true,
    options: {
      dir: { type: "string", default: "kerincing" },
      for: { type: "string" },
      ts: { type: "boolean", default: existsSync("tsconfig.json") },
      force: { type: "boolean", default: false },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });
  if (values.version) return console.log(version);
  if (values.help || !command) return console.log(HELP);

  switch (command) {
    case "add": {
      if (!rest.length) return fail("Which icon? For example: kerincing add bell");
      const { add } = await import("../src/add.js"), { find, isBold } = await import("../src/catalog.js");
      const r = add(rest, values.dir, { force: values.force, framework: values.for, types: values.ts });
      console.log(`Added ${rest.map((n) => find(n).name).join(", ")} to ${values.dir} (${r.written.length} files written, ${r.unchanged.length} already there)`);
      if (r.kept.length) console.log(`Kept these files, which differ from kerincing ${version} (you changed them, or they came with an older version):\n  ${r.kept.join("\n  ")}\nUse --force to replace them.`);
      const plain = rest.slice(1).filter((n) => isBold(n, find(n))).map((n) => find(n).name);
      if (plain.length) console.log(`Simple already: ${plain.join(", ")}. Add bold there, and the line is as wide as that of the -simple icons.`);
      return console.log(`\n${usage(find(rest[0]).name, values.for, { bold: isBold(rest[0], find(rest[0])) })}`);
    }
    case "search": {
      const hits = search(rest.join(" "));
      return hits.length ? print(hits) : fail(`Nothing found for "${rest.join(" ")}"`);
    }
    case "list": {
      if (!rest.length) return groups().forEach((g) => console.log(`${String(g.icons).padStart(4)}  ${g.group}`));
      const hits = search("", { group: rest.join(" ") });
      return hits.length ? print(hits) : fail(`No group "${rest.join(" ")}". Run: kerincing list`);
    }
    case "mcp": return (await import("../src/mcp.js")).serve();
    default: return fail(`Unknown command "${command}"\n\n${HELP}`);
  }
}

main().catch((e) => fail(e.message));
