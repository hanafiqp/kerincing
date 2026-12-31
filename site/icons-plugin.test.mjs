// node --test site/icons-plugin.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { gzipSync } from "node:zlib";
import { all } from "../studio/icons/index.js";
import { groups, listSource, icons } from "./icons-plugin.js";

const load = (source) => import(`data:text/javascript,${encodeURIComponent(source)}`);

test("the list names every icon and carries no drawings", async () => {
  const { list } = await load(listSource());
  const by = (a, b) => (a.name < b.name ? -1 : 1), what = (i) => ({ name: i.name, label: i.label, group: i.group, story: i.story, ...(i.simple && { simple: i.simple }) });
  assert.deepEqual(list.toSorted(by), all.map(what).toSorted(by));
  assert.ok(!listSource().includes("<svg"));
  const size = gzipSync(listSource()).length;
  assert.ok(size < 90_000, `${size} bytes`);
});

test("every group loads exactly its own icons", async () => {
  const plugin = icons(), parts = [...listSource().matchAll(/("[^"]+"): \(\) => import\("([^"]+)"\)/g)].map((m) => [JSON.parse(m[1]), m[2]]);
  assert.deepEqual(parts.map(([g]) => g).sort(), [...groups.keys()].sort());
  for (const [group, id] of parts) {
    const own = all.filter((i) => i.group === group).map((i) => i.name);
    const files = [...plugin.load(plugin.resolveId(id)).matchAll(/\/([\w-]+)\.js"/g)].map((m) => m[1]);
    assert.deepEqual(files, own, group);
  }
  assert.equal(plugin.resolveId("virtual:icons/nope"), undefined);
});
