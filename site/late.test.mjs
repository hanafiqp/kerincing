// node --test site/late.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { getter, chooser } from "./src/scripts/late.js";
import { listSource } from "./icons-plugin.js";

const setup = () => {
  const tiles = ["a1 a", "a2 a", "b1 b"].map((s) => { const [name, group] = s.split(" "); return { icon: { name, group } }; });
  const asked = [], came = [], put = [], lost = []; let stayed = 0;
  const load = (group) => new Promise((ok, no) => asked.push({ group, no, ok: () => ok(tiles.filter((t) => t.icon.group === group).map((t) => ({ ...t.icon, svg: "<svg>" }))) }));
  const ready = getter({ tiles, load, came: (l) => came.push(...l.map((t) => t.icon.name)), lost: (v) => lost.push(v) });
  return { tiles, asked, came, put, lost, stayed: () => stayed, ready, choose: chooser({ ready, put: (t) => put.push(t.icon.name), stay: () => stayed++ }) };
};

test("a drawing that comes after another choice changes nothing", async () => {
  const s = setup(), first = s.choose(s.tiles[0]), second = s.choose(s.tiles[2]);
  s.asked[1].ok(); assert.equal(await second, true);
  s.asked[0].ok(); assert.equal(await first, false);
  assert.deepEqual(s.put, ["b1"]);
});
test("a failed group leaves the old choice, and works on the next try for all its tiles", async () => {
  const s = setup(), first = s.choose(s.tiles[0]);
  s.asked[0].no(new Error("offline")); assert.equal(await first, false);
  assert.deepEqual([s.put, s.lost, s.stayed()], [[], [true], 1]);
  const again = s.choose(s.tiles[0]);
  s.asked[1].ok(); assert.equal(await again, true);
  assert.deepEqual([s.put, s.lost, s.came], [["a1"], [true, false], ["a1", "a2"]]);
});
test("another group that loads does not hide that one is still missing", async () => {
  const s = setup(), a = s.choose(s.tiles[0]);
  s.asked[0].no(new Error("offline")); await a;
  const b = s.choose(s.tiles[2]); s.asked[1].ok(); await b;
  assert.equal(s.lost.at(-1), true);
  const again = s.choose(s.tiles[0]); s.asked[2].ok(); await again;
  assert.equal(s.lost.at(-1), false);
});
test("the first icon still gets its place when the one that overtook it fails", async () => {
  for (const firstComes of ["before", "after"]) {
    const s = setup(), first = s.choose(s.tiles[0]), second = s.choose(s.tiles[2]);
    const come = async () => { s.asked.filter((a) => a.group === "a").forEach((a) => a.ok()); assert.equal(await first, false); };
    if (firstComes === "before") await come();
    s.asked[1].no(new Error("offline"));
    if (firstComes === "after") { await new Promise((r) => setTimeout(r)); await come(); }
    assert.equal(await second, false);
    assert.deepEqual(s.put, ["a1"], firstComes);
  }
});
test("a group that failed is asked for again, one that came is not", async () => {
  let tries = 0;
  globalThis.fetchGroup = async () => { if (!tries++) throw new Error("offline"); return { default: ["cat"] }; };
  const { load } = await import(`data:text/javascript,${encodeURIComponent(listSource().replace(/import\("[^"]+"\)/g, "fetchGroup()"))}`);
  await assert.rejects(load("Animals"));
  assert.deepEqual(await load("Animals"), ["cat"]);
  await load("Animals");
  assert.equal(tries, 2);
});
