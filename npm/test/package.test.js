// Tests the packed tarball, not the working tree, so a missing file fails here and not for users.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { appendFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { STYLES as shipped } from "../src/catalog.js";
import { TONES } from "../src/types.js";
import { WRAPPERS } from "../src/wrappers.js";
import { PACKS } from "../../studio/audio.js";
import { STYLES } from "../../studio/variants.js";

const pkg = fileURLToPath(new URL("..", import.meta.url));
let dir, bin;
const run = (...args) => execFileSync(process.execPath, [bin, ...args], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

before(() => {
  dir = mkdtempSync(join(tmpdir(), "kerincing-"));
  execFileSync("npm", ["pack", "--pack-destination", dir], { cwd: pkg, stdio: "ignore" });
  const tgz = readdirSync(dir).find((f) => f.endsWith(".tgz"));
  execFileSync("npm", ["init", "-y"], { cwd: dir, stdio: "ignore" });
  execFileSync("npm", ["install", "--no-audit", "--no-fund", `./${tgz}`], { cwd: dir, stdio: "ignore" });
  bin = join(dir, "node_modules/kerincing/bin/kerincing.js");
});
after(() => rmSync(dir, { recursive: true, force: true }));

test("the style list matches the studio", () => assert.deepEqual(shipped, STYLES));

test("add copies files whose imports all resolve", () => {
  run("add", "bell", "coffee-cup", "--dir", "src/k");
  const files = readdirSync(join(dir, "src/k"), { recursive: true }).filter((f) => f.endsWith(".js")).map((f) => join(dir, "src/k", f));
  assert.ok(files.some((f) => f.endsWith("coffee-cup.js")));
  for (const f of files) {
    const code = readFileSync(f, "utf8").replace(/^\s*\/\/.*$/gm, "");
    for (const [, spec] of code.matchAll(/\bfrom\s+"([^"]+)"/g)) assert.ok(files.includes(resolve(dirname(f), spec)), `${f} imports ${spec}`);
  }
});

test("a recording comes along with its icon only", () => {
  run("add", "lion", "--dir", "zoo");
  const lion = readFileSync(join(dir, "zoo/icons/lion.js"), "utf8"), [, sample] = lion.match(/from "\.\.\/(samples\/[^"]+)"/);
  assert.match(readFileSync(join(dir, "zoo", sample), "utf8"), /CC0/);
  run("add", "bell", "tiger", "--dir", "quiet");
  assert.ok(!readdirSync(join(dir, "quiet")).includes("samples"));
});

test("the tones in the types match the studio", () => assert.deepEqual(TONES, Object.keys(PACKS)));

test("the types hold in a strict TypeScript project", () => {
  const at = join(dir, "typed");
  mkdirSync(at);
  writeFileSync(join(at, "tsconfig.json"), JSON.stringify({ compilerOptions: { strict: true, module: "ESNext", moduleResolution: "Bundler", target: "ES2022", lib: ["ES2022", "DOM"], jsx: "react-jsx", noEmit: true, typeRoots: [join(pkg, "node_modules/@types")], paths: { react: [join(pkg, "node_modules/@types/react")], "react/*": [join(pkg, "node_modules/@types/react/*")] } }, include: ["*.tsx"] }));
  execFileSync(process.execPath, [bin, "add", "bell", "search-simple", "--for", "react"], { cwd: at, stdio: "ignore" }); // the tsconfig.json alone turns the types on
  writeFileSync(join(at, "app.tsx"), `import bell from "./kerincing/icons/bell.js";
import { Kerincing } from "./kerincing/Kerincing.jsx";
import { mount } from "./kerincing/mount.js";
import { setPack } from "./kerincing/audio.js";
export const good = <Kerincing icon={bell} look="line" size={24} sound={() => false} aria-label="Alerts" onClick={(e) => e.currentTarget.blur()} />;
mount(document.createElement("button"), bell, { style: "solid" }).destroy();
setPack("soft");
// @ts-expect-error
export const noSuchStyle = <Kerincing icon={bell} look="lines" />;
// @ts-expect-error
setPack("loud");
`);
  const tsc = join(pkg, "node_modules/typescript/bin/tsc");
  try { execFileSync(process.execPath, [tsc, "-p", at], { encoding: "utf8" }); } catch (e) { assert.fail(e.stdout); }
});

test("Vue and Svelte get a TypeScript component, and only when asked", () => {
  for (const [framework, file] of [["vue", "Kerincing.vue"], ["svelte", "Kerincing.svelte"]]) {
    run("add", "bell", "--for", framework, "--dir", `${framework}-ts`, "--ts");
    run("add", "bell", "--for", framework, "--dir", `${framework}-js`);
    assert.match(readFileSync(join(dir, `${framework}-ts`, file), "utf8"), /lang="ts"[^]*type Icon/);
    assert.doesNotMatch(readFileSync(join(dir, `${framework}-js`, file), "utf8"), /lang="ts"/);
    assert.ok(!readdirSync(join(dir, `${framework}-js`), { recursive: true }).some((f) => f.endsWith(".d.ts")));
  }
  // Every change for TypeScript must still find its place in the component.
  for (const { source, typed = [] } of Object.values(WRAPPERS)) for (const [from] of typed) assert.ok(source.includes(from), from);
});

test("add keeps a file you changed, unless forced", () => {
  run("add", "bell", "--dir", "keep");
  const f = join(dir, "keep/icons/bell.js");
  appendFileSync(f, "// mine\n");
  assert.match(run("add", "bell", "--dir", "keep"), /Kept these files/);
  assert.match(readFileSync(f, "utf8"), /\/\/ mine/);
  run("add", "bell", "--dir", "keep", "--force");
  assert.doesNotMatch(readFileSync(f, "utf8"), /\/\/ mine/);
});

test("the usage lines are valid JavaScript for every icon", async () => {
  const { usage } = await import("../src/catalog.js");
  const { check } = await import("./syntax.js");
  for (const name of ["package", "user-check", "bell"]) check(usage(name, "react").split("\n")[0]);
  // The plain example uses the page's own document, so an icon may not take that name.
  assert.doesNotMatch(usage("document"), /import document /);
  for (const { name } of JSON.parse(readFileSync(new URL("../icons.json", import.meta.url)))) assert.match(usage(name), /^import [A-Za-z]\w* from /, name);
});

test("another name of an icon finds it first", async () => {
  const { search } = await import("../src/catalog.js");
  assert.equal(search("pin-off")[0].name, "unpin"); assert.equal(search("radio-on")[0].name, "record-circle");
});

test("--for adds a component for the framework", () => {
  for (const [name, file] of [["react", "Kerincing.jsx"], ["vue", "Kerincing.vue"], ["svelte", "Kerincing.svelte"]]) {
    assert.match(run("add", "bell", "--dir", name, "--for", name), new RegExp(file));
    assert.match(readFileSync(join(dir, name, file), "utf8"), /destroy/);
  }
  assert.throws(() => run("add", "bell", "--for", "ember"), /--for takes one of/);
});

test("every component passes sound and motion on", () => {
  for (const { source } of Object.values(WRAPPERS)) for (const option of ["sound", "motion"]) assert.match(source, new RegExp(`mount\\(.*\\b${option}\\b`));
});

test("an unknown icon fails and writes nothing", () => {
  assert.throws(() => run("add", "bel", "--dir", "none"), /no icon named "bel"/);
  assert.ok(!readdirSync(dir).includes("none"));
});

test("everyday names find their icon", async () => {
  const { find, search } = await import("../src/catalog.js");
  for (const [typed, name] of Object.entries({ plus: "plus", minus: "minus", x: "x", check: "check", add: "plus", close: "x", delete: "trash-can", remove: "trash-can", trash: "trash-can", settings: "settings-gear", menu: "menu-burger", edit: "pencil-edit", copy: "copy-pages", mail: "envelope", lock: "padlock", loading: "loader-spinner" })) {
    assert.equal(find(typed)?.name, name, typed);
    assert.equal(search(typed)[0].name, name, `searching ${typed}`);
  }
  assert.match(run("add", "trash", "--dir", "other"), /Added trash-can/);
  assert.ok(readdirSync(join(dir, "other/icons")).includes("trash-can.js"));
});

test("search and list", () => {
  assert.match(run("search", "coffee").split("\n")[0], /^coffee-/);
  assert.match(run("list"), /Food & drink/);
});

test("simple icons are found by name, by word, and by the other names of their icon", async () => {
  const { icons, find, search } = await import("../src/catalog.js"), simple = icons.filter((i) => i.name.endsWith("-simple"));
  assert.ok(simple.length > 500);
  for (const i of simple) assert.ok(find(i.name.slice(0, -7)), i.name);
  assert.equal(search("", {}).length, icons.length);
  assert.match(run("search", "airplane").split("\n")[0], /^airplane /);
  assert.match(run("search", "airplane", "simple").split("\n")[0], /^airplane-simple /);
  assert.equal(find("trash-simple")?.name, "trash-can-simple");
});

test("an icon that is simple already answers to its simple name, and the code says bold", async () => {
  const { find, icons, isBold, search, usage } = await import("../src/catalog.js");
  assert.ok(!icons.some((i) => i.name === "clock-simple"));
  assert.equal(find("clock-simple")?.name, "clock");
  assert.equal(search("clock simple")[0].name, "clock");
  for (const i of icons) if (!i.name.endsWith("-simple")) assert.ok(find(`${i.name}-simple`), i.name); // every icon has a simple form
  assert.equal(isBold("clock-simple", find("clock-simple")), true);
  for (const n of ["clock", "bell-simple"]) assert.equal(isBold(n, find(n)), false, n);
  assert.match(usage("clock", "react", { bold: true }), /look="line" size=\{24\} bold \/>/);
  assert.match(usage("clock", "vue", { bold: true }), /look="line" :size="24" bold \/>/);
  assert.match(usage("clock", undefined, { bold: true }), /bold: true/);
  assert.doesNotMatch(usage("clock", "react"), /bold/);
  assert.match(run("add", "bell-simple", "clock-simple", "--dir", "two"), /Simple already: clock\. Add bold/);
});

test("the MCP server answers", async () => {
  const client = new Client({ name: "test", version: "0" });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [bin, "mcp"], cwd: dir }));
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ["get_icon", "list_groups", "search_icons"]);
  const call = async (name, args = {}) => client.callTool({ name, arguments: args });
  const found = JSON.parse((await call("search_icons", { query: "bell", limit: 3 })).content[0].text);
  assert.equal(found.icons.length, 3);
  assert.equal(found.icons[0].name, "bell");
  assert.match((await call("get_icon", { name: "airplane-simple" })).content[0].text, /look="line" size=\{24\}/);
  assert.ok(JSON.parse((await call("list_groups")).content[0].text).length > 10);
  assert.match((await call("get_icon", { name: "bell", source: true })).content[0].text, /export default/);
  assert.equal((await call("get_icon", { name: "nope" })).isError, true);
  await client.close();
});
test("names from other icon sets find our icon", async () => {
  const { find } = await import("../src/catalog.js");
  for (const [asked, name] of Object.entries({ "circle-plus": "plus-circle", "house-plus": "home-plus", "square-arrow-up": "arrow-up-square", "funnel-x": "filter-x", "image-up": "image-arrow-up", "file-cog": "file-settings", "cart-plus": "cart-add", "rotate-cw": "rotate-right" })) assert.equal(find(asked)?.name, name, asked);
});
