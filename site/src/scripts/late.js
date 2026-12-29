// Drawings come late, or not at all. This keeps things in order then; it does not touch the page.

// ready(t) waits for the drawing of a tile's icon, and gives its whole group theirs.
// came(tiles): these just got a drawing. lost(yes): whether a group is still missing.
export const getter = ({ tiles, load, came, lost }, missing = new Set()) => async (t) => {
  if (t.icon.svg) return t.icon;
  const { group } = t.icon;
  let own;
  try { own = new Map((await load(group)).map((i) => [i.name, i])); } catch (e) { missing.add(group); lost(true); throw e; }
  missing.delete(group);
  lost(missing.size > 0);
  const fresh = tiles.filter((x) => !x.icon.svg && own.has(x.icon.name));
  for (const x of fresh) x.icon = own.get(x.icon.name);
  came(fresh);
  return t.icon;
};

// choose(t) puts an icon in place once it is there. True if it did; false if it could not load,
// or if another one was chosen while this one was on its way.
export function chooser({ ready, put, stay }) {
  let turn = 0;
  return async (t) => {
    const mine = ++turn;
    try { await ready(t); } catch { if (mine === turn) stay(); return false; }
    if (mine !== turn) return false;
    put(t);
    return true;
  };
}
