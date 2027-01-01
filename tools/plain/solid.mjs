// Fills a simple drawing in: the outer shapes are full, what lies inside them is a hole.
// So line and solid are one pair: the same plane, as a line and as a shape. Made from the line drawing, never drawn by hand;
// where the rules below guess wrong, SAY in solid-says.mjs puts it right.
//
// Classes in the result (simple.mjs turns them into those of studio/variants.js):  b a full shape · k a hole along the line, kf an open hole · h room round a shape that lies
// on another one (hn: round a line) · o a line of an icon that has no shape to fill, a little bolder
import { parse, Node } from "../draw/tree.mjs";
import { pathOf, runs } from "../pen/pen.mjs";
import { near, uncut } from "./kit.mjs";

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), r2 = (v) => +v.toFixed(2);
const area = (p) => { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return Math.abs(s / 2); };
const long = (p) => p.reduce((s, q, i) => (i ? s + dist(p[i - 1], q) : 0), 0);
const inside = (p, v) => { let w = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const [a, b] = v[i], [c, d] = v[j]; if (b > p[1] !== d > p[1] && p[0] < ((c - a) * (p[1] - b)) / (d - b) + a) w = !w; } return w; };
const away = (p, v) => Math.min(...v.map((q) => dist(p, q)));
const within = (r, body, slack = 0.7) => r.pts.filter((p) => inside(p, body.pts) || away(p, body.pts) < slack).length / r.pts.length;
const write = (pts, closed) => `M${near(pts, 0.03).map((v) => v.map(r2).join(" ")).join(" L")}${closed ? " Z" : ""}`;

// One path can hold several strokes; each may need its own paint.
function strokes(el) {
  const d = pathOf(el), all = runs(d, 0.5), bits = /.m/s.test(d.replace(/^\s*m/, "M")) ? [] : d.split(/(?=M)/).filter((x) => x.trim());
  const plain = bits.length === all.length;
  return all.map((r, i) => ({ el, i, pts: r.pts, closed: r.closed || dist(r.pts[0], r.pts.at(-1)) < 0.05, d: plain ? bits[i].trim() : write(r.pts, r.closed) }));
}
// An open outline that still encloses something: a wall that stands on the ground, shoulders at the lower edge.
function cups(r, all) {
  const a = r.pts[0], b = r.pts.at(-1), l = long(r.pts) + dist(a, b);
  if ((4 * Math.PI * area(r.pts)) / l ** 2 < 0.4) return false;
  if (area(r.pts) > 300 && all.some((t) => t !== r && away(a, t.pts) < 1.2 && away(b, t.pts) < 1.2)) return true; // it closes against one other stroke
  if (Math.abs(a[1] - b[1]) > 1) return false;
  if (a[1] > 38) return (r.shut = true); // its lower edge is drawn too
  return all.some((t) => t !== r && !t.closed && long(t.pts) - dist(t.pts[0], t.pts.at(-1)) < 0.5 && away(a, t.pts) < 1 && away(b, t.pts) < 1);
}

/** The solid drawing (a tree) for a line drawing. `say`: see solid-says.mjs. */
export function solidOf(draw, say = {}) {
  let from = draw;
  for (let again = true; again; ) { // back to before the cut; the sign gets room of its own instead
    again = false;
    for (const { left, markup, sign, back } of uncut) if (left !== markup && left.length > 20 && from.includes(left) && from.replace(left, "").includes(sign)) { from = from.replace(left, () => markup + (say.bare ? "" : `<g class="room">${back ? `<path d="${back}"/>` : ""}${sign.replace(/ data-part="[^"]*"/g, "")}</g>`)); again = true; }
  }
  const tree = parse(from), top = tree.children[0], all = [], rooms = tree.querySelectorAll(".room");
  for (const el of tree.querySelectorAll("path, circle, rect, ellipse, line, polyline, polygon")) if (!el.closest(".room") && el.attrs.display !== "none") all.push(...strokes(el));
  all.forEach((r, n) => { r.n = n; r.dot = r.el.classes.includes("dot"); r.full = r.el.classes.includes("full"); r.area = area(r.pts); r.say = Object.keys(say).find((k) => say[k].includes?.(n)); });
  for (const [n, d] of Object.entries(say.under ?? {})) all.push({ el: all[n].el, n: +n - 0.5, d, pts: runs(d, 0.5)[0].pts, closed: true, area: area(runs(d, 0.5)[0].pts), say: "fill" });
  // A sign in the corner stays a line: it stands beside the shape, in the room cut out for it.
  const signs = rooms.flatMap((g) => g.querySelectorAll("path, circle, rect").flatMap(strokes)).map((r) => r.d);
  for (const r of all) if (!r.say && (signs.includes(r.d) || (r.dot && rooms.some((g) => g.querySelectorAll(".dot").some((d) => d.attrs.cx === r.el.attrs.cx && d.attrs.cy === r.el.attrs.cy))))) r.say = "line";
  const shapes = all.filter((r) => !r.dot && (["fill", "shut"].includes(r.say) || (!r.say && (r.closed || cups(r, all.filter((t) => !t.dot))))));
  for (const r of all) r.kind = "line";
  const bodies = [];
  for (const r of shapes.sort((a, b) => b.area - a.area)) if (r.say || !bodies.some((b) => within(r, b) > 0.92)) { r.kind = "body"; bodies.push(r); r.shut ||= r.say === "shut"; r.over = !r.say && bodies.some((b) => b !== r && (r.pts.some((p) => inside(p, b.pts)) || Math.min(...r.pts.map((p) => away(p, b.pts))) < 2.2)); }
  for (const r of all) {
    if (r.kind === "body") continue;
    if (r.say === "hole") { r.kind = "hole"; continue; }
    if (["cut", "both"].includes(r.say)) { r.kind = r.say; continue; }
    if (r.say === "line") continue;
    const share = Math.max(0, ...bodies.map((b) => within(r, b))); r.share = share;
    if (share > 0.85) r.kind = "hole";
    else if (share > 0.3 && !r.dot && !r.full && !r.closed) r.kind = "both";
  }
  const none = !bodies.length && !all.some((r) => r.full);
  // Write it again: in each group the shapes first, large before small, then the lines and holes in the order they pile up: those of the thing, the room round its sign, the sign.
  const shape = (d, cls) => Object.assign(new Node("path", { ...(cls && { class: cls }), d }));
  const build = (g) => {
    const full = [], rest = [], out = new Node(g.tag, Object.fromEntries(Object.entries(g.attrs).filter(([k]) => k !== "class")));
    for (const c of g.children) {
      if (c.classes.includes("room")) { for (const r of rest) r[0] -= 9; /* what stands before the room is cut by it, lines too */ for (const el of c.querySelectorAll("path, circle, rect")) for (const r of strokes(el)) rest.push([1, shape(r.d, r.closed ? "h" : "hn")]); continue; }
      if (c.children.length || c.tag === "g") { const [node, size] = build(c); if (node.children.length) (size ? full : rest).push([size || 2, node]); continue; }
      for (const r of all.filter((x) => x.el === c)) {
        if (r.kind === "body") { const both = []; if (r.over) both.push(shape(r.d, "h")); both.push(shape(r.shut && !r.closed ? `${r.d} Z` : r.d, "b")); full.push([r.area, ...both]); }
        else if (r.dot) { const n = new Node("circle", { class: r.kind === "hole" ? "dot k" : "dot", cx: c.attrs.cx, cy: c.attrs.cy, r: c.attrs.r }); rest.push([3, n]); }
        else if (r.kind === "both") {
          let now = [], was = null; const end = () => { if (now.length > 2) rest.push([was ? 3 : 2, shape(write(now), was ? "k" : null)]); };
          // In and out of a shape: a hole inside it, a line outside.
          for (const p of r.pts) { const i = bodies.some((b) => inside(p, b.pts)); if (was !== null && i !== was) { now.push(p); end(); now = []; } was = i; now.push(p); } end();
        } else if (r.kind === "cut") rest.push([3, shape(r.d, "kf")]);
        else rest.push([r.kind === "hole" ? 3 : 2, shape(r.d, [r.full && "full", r.kind === "hole" && "k", none && "o"].filter(Boolean).join(" ") || null)]);
      }
    }
    full.sort((a, b) => b[0] - a[0]); rest.sort((a, b) => a[0] - b[0]);
    out.children = [...full, ...rest].flatMap(([, ...n]) => n); for (const n of out.children) n.parentElement = out;
    const lit = g.classes.filter((x) => x === "lit"); if (lit.length) out.attrs.class = "lit";
    return [out, full.length ? full[0][0] : 0];
  };
  return { solid: build(top)[0], all, bodies, strokes, signs: rooms.flatMap((g) => g.querySelectorAll("path, circle, rect").flatMap(strokes)).map((r) => r.pts) };
}
