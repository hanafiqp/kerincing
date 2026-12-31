// Arrows, chevrons and carets, all in the fat rounded look of arrow-up.
import { box, disc, poly, thick, bow, turn, union, stroke, trail } from "./shape.mjs";

const G = "#3CCB6C", S = "#2F9BFF", O = "#FF8A3D", Y = "#FFC21F", T = "#16C2B0", P = "#F06595", V = "#8B5CF6", B = "#5B6CFF";
// A thick line through the points that ends in an arrow head. The last point is the tip.
export const bent = (pts, { w = 10.4, hl = 13.5, hw = 13.6, bend = 2.4, r = 2.4 } = {}) => {
  const tip = pts.at(-1), from = pts.at(-2), l = Math.hypot(tip[0] - from[0], tip[1] - from[1]), u = [(tip[0] - from[0]) / l, (tip[1] - from[1]) / l], neck = [tip[0] - u[0] * hl, tip[1] - u[1] * hl], line = [...pts.slice(0, -1), neck], L = [], R = [];
  const unit = (a, b) => { const k = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / k, (b[0] - a[0]) / k]; };
  line.forEach((p, i) => {
    const a = line[i - 1], b = line[i + 1], q = unit(a ?? p, a ? p : b), v = b ? unit(p, b) : q, m = [q[0] + v[0], q[1] + v[1]], k = Math.hypot(...m), d = [m[0] / k, m[1] / k], h = w / 2 / (d[0] * q[0] + d[1] * q[1]), at = p[2] ?? (a && b ? bend : a ? 0.6 : 3);
    L.push([p[0] + d[0] * h, p[1] + d[1] * h, at]); R.push([p[0] - d[0] * h, p[1] - d[1] * h, at]);
  });
  const side = [-u[1], u[0]], end = [tip[0] - u[0] * 1.6, tip[1] - u[1] * 1.6], barb = (s) => [end[0] - u[0] * hl * 0.96 + side[0] * hl * 0.96 * s, end[1] - u[1] * hl * 0.96 + side[1] * hl * 0.96 * s];
  return stroke(poly([...L, [neck[0] + side[0] * hw, neck[1] + side[1] * hw, r], [...tip, r], [neck[0] - side[0] * hw, neck[1] - side[1] * hw, r], ...R.reverse()]), `${trail([...pts.slice(0, -1), end], Math.max(0, ...pts.map((p) => p[2] ?? 0)))} ${trail([barb(1), end, barb(-1)])}`, w);
};
export const both = (a, b, o = {}) => { // heads at both ends
  const { w = 9.6, hl = 12, hw = 12, r = 2.4 } = o, l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], s = [-u[1], u[0]], at = (p, k, j, q) => [p[0] + u[0] * k + s[0] * j, p[1] + u[1] * k + s[1] * j, q];
  const A = at(a, 1.6, 0), B = at(b, -1.6, 0), k = hl * 0.92;
  return stroke(poly([at(a, 0, 0, r), at(a, hl, hw, r), at(a, hl, w / 2, 0.6), at(b, -hl, w / 2, 0.6), at(b, -hl, hw, r), at(b, 0, 0, r), at(b, -hl, -hw, r), at(b, -hl, -w / 2, 0.6), at(a, hl, -w / 2, 0.6), at(a, hl, -hw, r)]), [[A, B], [at(A, k, k), A, at(A, k, -k)], [at(B, -k, k), B, at(B, -k, -k)]].map(trail).join(" "), w);
};
const DEG = { up: 0, right: 90, down: 180, left: 270 }, COL = { up: G, right: S, down: O, left: Y };
const go = (deg, d) => turn([[0, -d]], deg, 0, 0)[0].slice(0, 2).map((v) => +v.toFixed(1));

export default ({ draw }) => {
  const put = (name, story, color, parts, motion, more = {}) => draw(name, "Basic arrows", story, color, 0.8, parts, motion, more);
  const at = (pts, deg) => turn(pts, deg);

  put("arrow-up-left", "Arrow flies up to the corner", P, [["arrow", bent([[40, 40], [7, 7]])]], [{ verb: "slide", part: "arrow", by: [-3, -3], hold: 120, sfx: "whistle" }]);
  put("arrow-down-right", "Arrow darts to the corner", B, [["arrow", bent([[8, 8], [41, 41]])]], [{ verb: "slide", part: "arrow", by: [3, 3], hold: 120, sfx: "drop" }]);
  const BAR = [[6.5, 4.5], [41.5, 4.5], [41.5, 12], [6.5, 12]], LOW = BAR.map(([x, y]) => [x, y + 31.6]);
  for (const d of ["left", "right"]) put(`arrow-${d}-to-line`, `Arrow flies ${d} and bumps the bar`, COL[d], [["bar", poly(at(BAR, DEG[d]), 3), T], ["arrow", poly(at([[24, 16], [39, 31], [30, 31], [30, 43.5], [18, 43.5], [18, 31], [9, 31]], DEG[d]), 2.6)]], [{ verb: "slide", part: "arrow", by: go(DEG[d], 3), hold: 140, material: "whoosh" }, { verb: "slide", part: "bar", by: go(DEG[d], 2), hold: 60, material: "switch", delay: 220 }]);
  for (const d in DEG) put(`arrow-${d}-from-line`, `Arrow lifts off the bar and flies ${d}`, COL[d], [["bar", poly(at(LOW, DEG[d]), 3), d === "right" ? O : B], ["arrow", poly(at([[24, 4.5], [39, 19.5], [30, 19.5], [30, 32], [18, 32], [18, 19.5], [9, 19.5]], DEG[d]), 2.6)]], [{ verb: "press", part: "bar", depth: 1.4, sfx: "click" }, { verb: "slide", part: "arrow", by: go(DEG[d], 3), hold: 160, material: "whoosh", delay: 80 }]);
  put("arrow-down-to-dot", "Arrow drops onto the dot", O, [["dot", disc(24, 39.4, 5.4), S], ["arrow", bent([[24, 5], [24, 31]], { hl: 13, hw: 13 })]], [{ verb: "slide", part: "arrow", by: [0, 3.4], hold: 60, sfx: "drop" }, { verb: "pop", part: "dot", scale: 1.25, delay: 190, tone: "pop" }]);
  put("arrow-up-from-dot", "Arrow shoots up from the dot", G, [["dot", disc(24, 39.4, 5.4), V], ["arrow", bent([[24, 31], [24, 4]], { hl: 13, hw: 13 })]], [{ verb: "pop", part: "dot", scale: 1.25, tone: "pop" }, { verb: "slide", part: "arrow", by: [0, -3], hold: 140, sfx: "whistle", delay: 120 }]);

  for (const [name, a, b, c] of [["move-horizontal", [3, 24], [45, 24], S], ["move-vertical", [24, 3], [24, 45], G], ["move-diagonal", [41.5, 6.5], [6.5, 41.5], P], ["move-diagonal-2", [6.5, 6.5], [41.5, 41.5], V]]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), by = [((b[0] - a[0]) / l) * 3.4, ((b[1] - a[1]) / l) * 3.4].map((v) => +v.toFixed(1)); put(name, "Slides one way, then the other", c, [["arrow", both(a, b)]], [{ verb: "slide", part: "arrow", by, hold: 40, sfx: "swoosh" }, { verb: "slide", part: "arrow", by: by.map((v) => -v), hold: 40, delay: 320, sfx: "none" }]); }

  // corner-right-up: comes from the left going right, then turns up.
  const CORNERS = { "corner-up-right": [[11, 43], [11, 18], [43, 18]], "corner-down-left": [[37, 5], [37, 30], [5, 30]], "corner-left-up": [[43, 37], [18, 37], [18, 5]], "corner-left-down": [[43, 11], [18, 11], [18, 43]], "corner-right-up": [[5, 37], [30, 37], [30, 5]], "corner-right-down": [[5, 11], [30, 11], [30, 43]] }, tones = [T, P, G, O, B, V];
  Object.entries(CORNERS).forEach(([name, p], i) => { const [a, b] = p.slice(-2), u = [Math.sign(b[0] - a[0]) * 3.4, Math.sign(b[1] - a[1]) * 3.4]; p[1] = [...p[1], 5]; put(name, `Turns the corner and heads ${name.split("-")[2]}`, tones[i], [["arrow", bent(p, { hl: 13, hw: 12.6 })]], [{ verb: "slide", part: "arrow", by: u, hold: 130, sfx: ["swoosh", "skate", "whistle", "drop", "jet", "slurp"][i] }]); });
  const loop = (deg) => at([[36, 42], [36, 21], ...bow(24.6, 20.4, 11.4, 0, -180, 14).slice(1, -1), [13.2, 21], [13.2, 43]], deg);
  for (const [name, deg, c, sfx] of [["u-turn-down", 0, O, "boing"], ["u-turn-left", 90, Y, "squeak"], ["u-turn-up", 180, G, "whistle"], ["u-turn-right", 270, S, "skate"]]) { put(name, `Swings all the way round and heads ${name.split("-")[2]}`, c, [["arrow", bent(loop(deg), { w: 8.8, hl: 12.6, hw: 11.4, bend: 1 })]], [{ verb: "ring", part: "arrow", pivot: [24, 24], amp: 13, cycles: 2, tone: "none", sfx }]); }
  const round = (side) => { const flip = (pts) => pts.map(([x, y, r]) => [side > 0 ? 48 - x : x, y, r]), end = [10.2, 19], up = [0.42, -0.907], out = [0.907, 0.42], q = (a, b) => [end[0] + up[0] * a + out[0] * b, end[1] + up[1] * a + out[1] * b]; return union(thick(flip(bow(24, 25, 15, -48, 200, 26)), 8.4, 3, 1), poly(flip([q(11, 0), q(-4.6, 11), q(-4.6, -11)]), 2.6)); };
  put("rotate-left", "Winds back a full turn", V, [["arrow", round(-1)]], [{ verb: "spin", part: "arrow", pivot: [24, 25], turns: 1, dir: -1, duration: 820, sound: "whoosh" }]);
  put("rotate-right", "Winds on a full turn", T, [["arrow", round(1)]], [{ verb: "spin", part: "arrow", pivot: [24, 25], turns: 1, duration: 820, sound: "whirr" }]);

  // ---- chevrons ----
  const chev = (pts, deg, w = 8.6) => thick(at(pts, deg), w, 2.8, 2);
  for (const d of ["up", "down"]) put(`chevrons-${d}`, `Two chevrons skip ${d}, one after the other`, COL[d], [["tail", chev([[8.4, 38.6], [24, 27.6], [39.6, 38.6]], DEG[d])], ["lead", chev([[8.4, 22.6], [24, 11.6], [39.6, 22.6]], DEG[d])]], [{ verb: "slide", part: "lead", by: go(DEG[d], 3.6), hold: 330, material: "switch" }, { verb: "slide", part: "tail", by: go(DEG[d], 3.6), hold: 110, material: "switch", delay: 110 }]);
  for (const [name, deg, c] of [["chevron-first", 0, Y], ["chevron-last", 180, S]]) put(name, name === "chevron-first" ? "Jumps to the very start" : "Jumps to the very end", c, [["bar", poly(at([[7, 7], [15, 7], [15, 41], [7, 41]], deg), 3), T], ["chevron", chev([[37, 8.6], [24, 24], [37, 39.4]], deg)]], [{ verb: "slide", part: "chevron", by: deg ? [3.4, 0] : [-3.4, 0], hold: 60, material: "switch" }, { verb: "slide", part: "bar", by: deg ? [1.8, 0] : [-1.8, 0], hold: 40, sfx: "click", delay: 150 }]);
  const IN = [[9.4, 4.6], [24, 17.4], [38.6, 4.6]], OUT = [[9.4, 18.6], [24, 5.8], [38.6, 18.6]];
  for (const [name, one, deg, c, says, k, material] of [["chevrons-down-up", IN, 0, P, "Folds shut", 1, "stapler"], ["chevrons-right-left", IN, 270, O, "Squeezes together", 1, "leather"], ["chevrons-left-right", OUT, 270, S, "Stretches apart", -1, "zip"]]) put(name, says, c, [["a", chev(one, deg)], ["b", chev(one, deg + 180)]], [{ verb: "slide", part: "a", by: go(deg + 180, 2.6 * k), hold: 120, material }, { verb: "slide", part: "b", by: go(deg, 2.6 * k), hold: 120, sfx: "none" }]);
  for (const d in DEG) put(`caret-${d}`, `Caret taps ${d}`, COL[d], [["caret", poly(at([[24, 8, 5], [45.4, 38, 6], [2.6, 38, 6]], DEG[d]))]], [{ verb: "slide", part: "caret", by: go(DEG[d], 3.4), hold: 50, sfx: { up: "chirp", right: "click", down: "pop", left: "bubble" }[d] }]);

  // ---- arrows with company ----
  for (const [name, up] of [["sort-ascending", 1], ["sort-descending", 0]]) put(name, up ? "Lines line up from short to long" : "Lines line up from long to short", up ? G : O, [...[[5.6, up ? 10 : 22], [20, 16], [34.4, up ? 22 : 10]].map(([y, w], i) => [`row${i + 1}`, box(22.6, y, w, 8, 3.2), B]), ["arrow", bent(up ? [[11, 43], [11, 5]] : [[11, 5], [11, 43]], { w: 7.4, hl: 11, hw: 8.6 })]], [{ verb: "slide", part: "arrow", by: [0, up ? -3 : 3], hold: 120, material: "whoosh" }, ...[1, 2, 3].map((i) => ({ verb: "slide", part: `row${i}`, by: [2.6, 0], hold: 30, delay: 80 * i, ...(i > 1 ? { sfx: "none" } : { sfx: "typing" }) }))], { accent: B });
  put("arrows-merge", "Two paths join into one", V, [["arrow", bent([[24, 30], [24, 4]], { w: 8.6, hl: 13, hw: 12.6 })], ["left", thick([[24, 27], [9, 42]], 8.6, 3)], ["right", thick([[24, 27], [39, 42]], 8.6, 3)]], [{ verb: "slide", part: "left", by: [1.6, -1.6], hold: 60, material: "zip" }, { verb: "slide", part: "right", by: [-1.6, -1.6], hold: 60, sfx: "none" }, { verb: "slide", part: "arrow", by: [0, -3], hold: 90, delay: 130, sfx: "swoosh" }]);
  const quad = (o, i, w) => [0, 90, 180, 270].map((d) => bent(at([o, i], d), { w: 6.8, hl: 9.6, hw: 9.2, ...w }));
  for (const [name, a, b, c, says, k, sfx] of [["arrows-out", [27.6, 20.4], [43.6, 4.4], T, "Bursts out to every corner", 2, "whistle"], ["arrows-in", [43.4, 4.6], [27, 21], P, "Pulls in from every corner", -2, "squish"]]) put(name, says, c, quad(a, b).map((d, i) => [`a${i + 1}`, d]), [[1, -1], [1, 1], [-1, 1], [-1, -1]].map((u, i) => ({ verb: "slide", part: `a${i + 1}`, by: u.map((v) => v * k * 0.8), hold: 120, ...(i ? { sfx: "none" } : { sfx }) })));
  put("arrow-wave", "Arrow snakes along", S, [["arrow", bent([[5, 26], [11, 15], [18, 14], [24, 24], [29, 33], [36, 31], [43.5, 14]].map((p, i) => (i && i < 6 ? [...p, 5] : p)), { w: 8.2, hl: 12.4, hw: 11 })]], [{ verb: "ring", part: "arrow", pivot: [8, 26], amp: 9, cycles: 2, tone: "none", sfx: "skate" }]);
};
