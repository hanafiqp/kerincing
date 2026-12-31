// More arrows: in and out of a box, in pairs, to and from an axis, and the ways of going back.
import { box, disc, poly, thick, fat, bow, turn, union, cap } from "./shape.mjs";
import { bent, both } from "./arrows.mjs";

const G = "#3CCB6C", S = "#2F9BFF", O = "#FF8A3D", Y = "#FFB21F", T = "#16C2B0", P = "#F06595", V = "#8B5CF6", B = "#5B6CFF";
const DEG = { up: 0, right: 90, down: 180, left: 270 }, COL = { up: G, right: S, down: O, left: Y };
const go = (deg, d) => turn([[0, -d]], deg, 0, 0)[0].slice(0, 2).map((v) => +v.toFixed(1));
export default ({ draw }) => {
  const put = (name, story, color, parts, motion, more = {}, group = "Arrow ways") => draw(name, group, story, color, 0.8, parts, motion, more), at = (pts, deg) => turn(pts, deg);
  const fly = (by, sfx, more) => ({ verb: "slide", part: "arrow", by, hold: 120, sfx, ...more }), small = { w: 7, hl: 10.4, hw: 10.4 };

  // ---- in and out of a box ----
  const ROOM = [[13.6, 18.6], [6.6, 18.6, 3], [6.6, 42, 3], [41.4, 42, 3], [41.4, 18.6, 3], [34.4, 18.6]];
  for (const d in DEG) {
    const c = COL[d], frame = thick(at(ROOM, DEG[d]), 6, 2.4, 3), t = d === "down" || d === "left" ? S : B;
    put(`square-arrow-${d}-exit`, `Arrow leaves the box ${d}`, c, [["box", frame, t], ["arrow", bent(at([[24, 32], [24, 3.4]], DEG[d]), small)]], [fly(go(DEG[d], 3.4), "depart")], { accent: t }, "Arrows & boxes");
    put(`square-arrow-${d}-enter`, `Arrow comes into the box from ${{ up: "below", down: "above", left: "the right", right: "the left" }[d]}`, c, [["box", thick(at(ROOM, DEG[d] + 180), 6, 2.4, 3), t], ["arrow", bent(at([[24, 45], [24, 15.6]], DEG[d]), small)]], [fly(go(DEG[d], 3.4), "arrive")], { accent: t }, "Arrows & boxes");
  }
  const OPEN = [[24, 6.6], [6.6, 6.6, 3], [6.6, 41.4, 3], [41.4, 41.4, 3], [41.4, 24]];
  for (const [d, deg, c] of [["up-right", 0, T], ["down-right", 90, B], ["down-left", 180, P], ["up-left", 270, V]]) {
    const frame = thick(at(OPEN, deg), 6, 2.4, 3), by = turn([[2.6, -2.6]], deg, 0, 0)[0].slice(0, 2).map((v) => +v.toFixed(1)), t = c === B ? O : B;
    put(`square-arrow-${d}-exit`, "Arrow leaves the box over the corner", c, [["box", frame, t], ["arrow", bent(at([[20.4, 27.6], [44, 4]], deg), small)]], [fly(by, "depart")], { accent: t }, "Arrows & boxes");
    put(`square-arrow-${d}-enter`, "Arrow comes in over the corner", c, [["box", thick(at(OPEN, deg + 180), 6, 2.4, 3), t], ["arrow", bent(at([[4, 44], [28, 20]], deg), small)]], [fly(by, "arrive")], { accent: t }, "Arrows & boxes");
  }

  // ---- two arrows side by side, and one behind the other ----
  const pair = (deg, one = [[13, 44], [13, 5]], two = [[35, 44], [35, 5]]) => [bent(at(one, deg), { w: 7.6, hl: 11, hw: 10 }), bent(at(two, deg), { w: 7.6, hl: 11, hw: 10 })];
  for (const d in DEG) { const [a, b] = pair(DEG[d]); put(`arrows-${d}`, `Two arrows race ${d}`, COL[d], [["a", a], ["b", b, B]], [{ verb: "slide", part: "a", by: go(DEG[d], 3.4), hold: 60, sfx: { up: "rise", down: "fall" }[d] ?? "glide" }, { verb: "slide", part: "b", by: go(DEG[d], 3.4), hold: 60, delay: 110, sfx: "none" }], { accent: B }); }
  { const [a, b] = [bent([[13, 44], [13, 5]], { w: 7.6, hl: 11, hw: 10 }), bent([[35, 4], [35, 43]], { w: 7.6, hl: 11, hw: 10 })]; put("arrows-up-down", "One goes up, one goes down", G, [["a", a], ["b", b, O]], [{ verb: "slide", part: "a", by: [0, -3], hold: 90, sfx: "swap" }, { verb: "slide", part: "b", by: [0, 3], hold: 90, sfx: "none" }], { accent: O }); }
  { const h = (pts) => bent(pts, { w: 7.6, hl: 11, hw: 10 }); put("arrows-right-left", "One goes right, one goes left", S, [["a", h([[4, 13], [43, 13]])], ["b", h([[44, 35], [5, 35]]), P]], [{ verb: "slide", part: "a", by: [3, 0], hold: 90, sfx: "swap" }, { verb: "slide", part: "b", by: [-3, 0], hold: 90, sfx: "none" }], { accent: P }); }
  for (const d in DEG) put(`arrow-${d}-double`, `Two heads push ${d}`, COL[d], [["arrow", union(fat([[[24, 44], [24, 7]], [[10, 19], [24, 5.4], [38, 19]], [[10, 32], [24, 18.4], [38, 32]]].map((l) => at(l, DEG[d])), 7.2))]], [fly(go(DEG[d], 3.6), { up: "leapup", down: "leapdown" }[d] ?? "leap", { beats: 2 })]);
  for (const d in DEG) put(`arrow-big-${d}-dashed`, `Arrow gathers speed ${d}`, COL[d], [["tail", [poly(at([[15, 33], [33, 33], [33, 37.4], [15, 37.4]], DEG[d]), 1.6), poly(at([[15, 40.4], [33, 40.4], [33, 44.6], [15, 44.6]], DEG[d]), 1.6)], B], ["arrow", poly(at([[24, 3], [43, 21], [33, 21], [33, 30], [15, 30], [15, 21], [5, 21]], DEG[d]), 3)]], [{ verb: "slide", part: "tail", by: go(DEG[d], 2), hold: 40, sfx: "none" }, fly(go(DEG[d], 3.6), { up: "rise", down: "fall" }[d] ?? "glide")], { accent: B });

  // ---- an axis in the middle ----
  const AX = [box(21.4, 3, 5.2, 42, 2.4)], ax = (v) => (v ? AX : [box(3, 21.4, 42, 5.2, 2.4)]);
  for (const [name, v, to, says, sfx] of [["arrows-to-axis-horizontal", true, true, "Two arrows close in on the line", "shrink"], ["arrows-from-axis-horizontal", true, false, "Two arrows leave the line", "grow"], ["arrows-to-axis-vertical", false, true, "Pressed flat from both sides", "shrink"], ["arrows-from-axis-vertical", false, false, "Pushed apart from the line", "grow"]]) {
    const pts = to ? [[2.6, 24], [18, 24]] : [[18.6, 24], [2.6, 24]], deg = v ? 0 : 90, o = { w: 6.4, hl: 8.4, hw: 9, r: 2 }, k = to ? 2 : -2, by = v ? [k, 0] : [0, k];
    put(name, says, to ? T : V, [["axis", ax(v), O], ["a", bent(at(pts, deg), o)], ["b", bent(at(pts, deg + 180), o)]], [{ verb: "slide", part: "a", by, hold: 100, sfx }, { verb: "slide", part: "b", by: by.map((x) => -x), hold: 100, sfx: "none" }], { accent: O });
  }
  for (const [name, v, to, sfx] of [["chevrons-to-axis-horizontal", true, true, "shrink"], ["chevrons-from-axis-horizontal", true, false, "grow"], ["chevrons-to-axis-vertical", false, true, "shrink"], ["chevrons-from-axis-vertical", false, false, "grow"]]) {
    const c = (deg) => thick(at(to ? [[5, 14], [14.6, 24], [5, 34]] : [[14.6, 14], [5, 24], [14.6, 34]], deg), 6.4, 2.4, 1.6), deg = v ? 0 : 90, k = to ? 2 : -2, by = v ? [k, 0] : [0, k];
    put(name, to ? "Two chevrons close in on the line" : "Two chevrons leave the line", to ? P : S, [["axis", ax(v), Y], ["a", c(deg)], ["b", c(deg + 180)]], [{ verb: "slide", part: "a", by, hold: 100, sfx }, { verb: "slide", part: "b", by: by.map((x) => -x), hold: 100, sfx: "none" }], { accent: Y });
  }

  // ---- ways of going ----
  const spin = (sfx, dir = 1, turns = 1) => ({ verb: "spin", part: "arrow", pivot: [24, 24], turns, dir, duration: 520, sfx });
  const flip = (l) => l.map(([x, y, r]) => [48 - x, y, r]), CURVE = [[8, 42], [9, 30, 8], [16, 20, 8], [28, 17, 5], [44, 17]];
  put("arrow-share", "Bends off to someone else", S, [["arrow", bent(CURVE, { w: 9, hl: 13, hw: 13 })]], [fly([3.6, -1], "sent")]); put("arrow-reply", "Bends back to the sender", V, [["arrow", bent(flip(CURVE), { w: 9, hl: 13, hw: 13 })]], [fly([-3.6, -1], "loop")]);
  const twin = (l, k) => [bent(l, { w: 7, hl: 10, hw: 10.6 }), thick(k, 6.4, 2.4, 1.6)];
  { const [a, b] = twin([[43, 41], [42, 31, 6], [36, 23, 6], [28, 20, 4], [14, 20]], [[13.4, 9.6], [3.8, 20], [13.4, 30.4]]); put("arrow-reply-all", "Answers everyone at once", P, [["tail", b, B], ["arrow", a]], [{ verb: "slide", part: "tail", by: [-2, 0], hold: 90, sfx: "none" }, fly([-3, 0], "leap")], { accent: B }); }
  put("arrow-fork", "One path splits off", G, [["arrow", bent([[14, 45], [14, 5]], { w: 7.4, hl: 11, hw: 10 })], ["branch", bent([[14, 38], [28, 38, 6], [36, 30, 6], [36, 12]], { w: 7, hl: 9.6, hw: 9 }), O]], [fly([0, -3], "split"), { verb: "slide", part: "branch", by: [0, -3], hold: 90, delay: 110, sfx: "none" }], { accent: O });
  put("arrow-merge-right", "Two lanes become one", T, [["arrow", bent([[13, 45], [13, 4]], { w: 7.4, hl: 11, hw: 10 })], ["lane", thick([[37, 44], [37, 34, 6], [18, 24]], 7, 3, 4), V]], [{ verb: "slide", part: "lane", by: [-2, -2], hold: 80, sfx: "merge" }, fly([0, -3], "none", { delay: 100 })], { accent: V });
  put("arrow-around", "Goes round the thing in the way", B, [["thing", disc(24, 31, 6), O], ["arrow", bent([[5, 34], ...bow(24, 29, 17.4, 190, 340, 12).slice(1).map((p) => [...p, 3]), [42.6, 41]], { w: 7, hl: 10.6, hw: 9 })]], [{ verb: "ring", part: "arrow", pivot: [24, 31], amp: 10, cycles: 1, tone: "none", sfx: "uturn" }, { verb: "pop", part: "thing", scale: 1.1, tone: "none", sfx: "none" }], { accent: O });
  put("arrow-iteration", "Goes round once more", V, [["arrow", bent([[27, 41], [20, 41, 0], ...bow(20, 24, 15.6, 92, 318, 18).slice(1).map((p) => [...p, 2]), [37, 27]], { w: 7.4, hl: 11, hw: 10 })]], [spin("loop")]);
  put("arrow-swirl", "Swirls into the middle", P, [["arrow", bent([[40, 38], ...bow(24, 24, 19.6, 45, -200, 20).slice(1).map((p) => [...p, 2]), [12, 36, 4], [27, 34, 4], [27, 20]], { w: 6.4, hl: 9.6, hw: 9 })]], [spin("endless", -1)]);
  put("arrow-stairs-up", "Climbs step by step", G, [["steps", thick([[4, 43], [15, 43, 1], [15, 33, 1], [26, 33, 1], [26, 23, 1], [37, 23, 1], [37, 14]], 6.4, 2.4), B], ["arrow", bent([[6, 27], [26, 6]], { w: 6.4, hl: 9.6, hw: 9 })]], [fly([2.6, -2.6], "stepup", { beats: 2 })], { accent: B });
  put("arrow-stairs-down", "Goes down step by step", O, [["steps", thick([[4, 14], [11, 14, 1], [11, 23, 1], [22, 23, 1], [22, 33, 1], [33, 33, 1], [33, 43], [44, 43]], 6.4, 2.4), B], ["arrow", bent([[22, 5], [43, 26]], { w: 6.4, hl: 9.6, hw: 9 })]], [fly([2.6, 2.6], "stepdown", { beats: 2 })], { accent: B });
  put("arrow-through", "Goes straight through the wall", S, [["wall", [box(21, 3, 6, 11.6, 2.4), box(21, 33.4, 6, 11.6, 2.4)], O], ["arrow", bent([[3.6, 24], [44.6, 24]], { w: 8, hl: 12, hw: 11 })]], [fly([4, 0], "glide")], { accent: O });
  put("arrow-blocked", "Runs into the wall", "#FF5263", [["wall", box(37.4, 4, 7, 40, 3), B], ["arrow", bent([[3.6, 24], [32, 24]], { w: 9, hl: 13, hw: 13 })]], [fly([3, 0], "halt", { hold: 40 })], { accent: B });
  for (const d of ["left", "right"]) put(`arrow-${d}-thin`, `Glides ${d} on a long tail`, COL[d], [["arrow", fat([[[4, 24], [43, 24]], [[33, 13.4], [43.6, 24], [33, 34.6]]].map((l) => (d === "left" ? flip(l) : l)), 6)]], [fly(go(DEG[d], 4), "glide")]);
  for (const d of ["up", "down"]) put(`arrow-${d}-thin`, `Glides ${d} on a long tail`, COL[d], [["arrow", fat([[[24, 44], [24, 5]], [[13.4, 15], [24, 4.4], [34.6, 15]]].map((l) => (d === "down" ? l.map(([x, y]) => [x, 48 - y]) : l)), 6)]], [fly(go(DEG[d], 4), d === "up" ? "rise" : "fall")]);
  put("arrows-exchange-diagonal", "Trade places over the corner", T, [["a", bent([[6, 30], [30, 6]], { w: 7, hl: 10.4, hw: 10 })], ["b", bent([[42, 18], [18, 42]], { w: 7, hl: 10.4, hw: 10 }), P]], [{ verb: "slide", part: "a", by: [2.6, -2.6], hold: 80, sfx: "swap" }, { verb: "slide", part: "b", by: [-2.6, 2.6], hold: 80, sfx: "none" }], { accent: P });
  put("resize-width", "Stretches to both walls", S, [["walls", [box(3, 7, 6, 34, 2.6), box(39, 7, 6, 34, 2.6)], O], ["arrow", both([12, 24], [36, 24], { w: 6.4, hl: 7.6, hw: 9 })]], [{ verb: "pop", part: "arrow", scale: 1.14, tone: "none", sfx: "grow" }], { accent: O });
  put("resize-height", "Stretches to floor and ceiling", G, [["walls", [box(7, 3, 34, 6, 2.6), box(7, 39, 34, 6, 2.6)], O], ["arrow", both([24, 12], [24, 36], { w: 6.4, hl: 7.6, hw: 9 })]], [{ verb: "pop", part: "arrow", scale: 1.14, tone: "none", sfx: "grow" }], { accent: O });
  put("move-3d", "Pulls along three axes", V, [["arrow", union(fat([[[20, 28], [20, 5]], [[12.6, 12], [20, 4.6], [27.4, 12]], [[20, 28], [43, 28]], [[36, 20.6], [43.4, 28], [36, 35.4]], [[20, 28], [6, 42]], [[5.4, 32.6], [5.4, 42.6], [15.4, 42.6]]], 5.8))]], [{ verb: "pop", part: "arrow", scale: 1.1, tone: "none", sfx: "nudge" }]);
  put("rotate-3d", "Rolls round its axis", P, [["arrow", bent([[37, 34], ...bow(22, 24, 17.4, 32, 282, 18).slice(1).map(([x, y]) => [x, 24 + (y - 24) * 0.62, 2]), [42.6, 19.4]], { w: 6.4, hl: 9.6, hw: 9 })], ["axis", [box(21.2, 3, 5.6, 7, 2.4), box(21.2, 38.6, 5.6, 7, 2.4)], S]], [spin("turn")], { accent: S });
  void cap;
};
