// Plain shapes (cube, ring, pentagon) and written signs (braces, euro, square root, digits).
import { n, disc, box, poly, thick, bow, ngon, polar, star, heart, turn, union } from "./shape.mjs";
import { STROKES } from "./marks.mjs";

export default ({ draw, mixed }) => {
  const M = [24, 24], S = "#3F9BFF", R = "#FF5263", G = "#2FC274", O = "#FF8F4A", Y = "#FFB020", V = "#8B6CFF", P = "#FF6FA5", T = "#16B8C4", I = "#5865F2";
  const pop = (sfx, more = {}) => ({ verb: "pop", part: "shape", scale: 1.13, sfx, ...more }), rock = (sfx, more = {}) => ({ verb: "ring", part: "shape", pivot: M, amp: 12, cycles: 2, tone: "none", sfx, ...more }), spin = (sfx, more = {}) => ({ verb: "spin", part: "shape", pivot: M, turns: 1, duration: 760, sfx, ...more });
  const shape = (name, story, color, d, motion, size = 1, body = "ui") => draw(name, "Basic shapes", story, color, size, [["shape", d]], [motion], { body });
  shape("pentagon", "Turns once", T, ngon(5, 21.6, -90, 5, 25.4), spin("jingle"));
  shape("oval", "Rolls side to side", P, "M3 24 A21 15 0 1 0 45 24 A21 15 0 1 0 3 24 Z", rock("squeak"));
  shape("squircle", "Squishes and springs back", V, "M24 4 C39 4 44 9 44 24 C44 39 39 44 24 44 C9 44 4 39 4 24 C4 9 9 4 24 4 Z", pop("squish"));
  shape("rectangle", "Taps the table", O, box(3.4, 10, 41.2, 28, 5), rock("crunch", { amp: 7, cycles: 1 }), 1.2, "wood");
  shape("rectangle-vertical", "Stands up straight", S, box(10, 3.4, 28, 41.2, 5), rock("clink", { amp: 7, cycles: 1, pivot: [24, 44] }), 1.2, "metal");
  shape("capsule", "Tumbles over", R, box(3, 13, 42, 22, 11), spin("bubble", { duration: 640 }), 0.6);
  shape("parallelogram", "Leans in", G, poly([[13.4, 9], [44.6, 9], [34.6, 39], [3.4, 39]], 4.6), { verb: "slide", part: "shape", by: [4, 0], hold: 60, sfx: "swoosh" });
  shape("trapezoid", "Settles down", Y, poly([[14, 9], [34, 9], [44.6, 39], [3.4, 39]], 4.6), rock("chop", { amp: 6, cycles: 2, pivot: [24, 39] }), 1.4, "stone");
  shape("semicircle", "Rocks like a boat", O, "M7 15 H41 A3.4 3.4 0 0 1 44.4 18.6 A20.6 20.6 0 0 1 3.6 18.6 A3.4 3.4 0 0 1 7 15 Z", rock("boing", { amp: 14, cycles: 3, pivot: [24, 18] }));
  shape("quarter-circle", "Swings a quarter turn", T, "M10 5 A33.5 33.5 0 0 1 43 38 A4.6 4.6 0 0 1 38.4 42.6 H10 A4.6 4.6 0 0 1 5.4 38 V9.6 A4.6 4.6 0 0 1 10 5 Z", rock("wind", { amp: 18, cycles: 1, pivot: [8, 40] }));
  shape("ring-shape", "Rolls all the way round", V, disc(24, 24, 20) + " M24 14.6 A9.4 9.4 0 1 1 24 33.4 A9.4 9.4 0 1 1 24 14.6 Z", spin("jingle", { duration: 900 }), 0.5, "metal");
  shape("cross-shape", "Makes a quarter turn", R, poly([[16, 4], [32, 4], [32, 16, 1.2], [44, 16], [44, 32], [32, 32, 1.2], [32, 44], [16, 44], [16, 32, 1.2], [4, 32], [4, 16], [16, 16, 1.2]], 3.6), spin("chop", { turns: 0.25, duration: 300 }));
  shape("star-four", "Twinkles", Y, "M24 2.8 C26.4 15 33 21.6 45.2 24 C33 26.4 26.4 33 24 45.2 C21.6 33 15 26.4 2.8 24 C15 21.6 21.6 15 24 2.8 Z", pop("sparkle", { scale: 1.2 }), 0.5, "glass");
  shape("star-six", "Turns and glints", S, poly(Array.from({ length: 12 }, (_, i) => polar(24, 24, i % 2 ? 12.6 : 22, i * 30 - 90)), 2.4), spin("sparkle", { duration: 900 }), 0.6, "glass");
  shape("burst", "Bursts", O, poly(Array.from({ length: 24 }, (_, i) => [...polar(24, 24, i % 2 ? 15.4 : 21.8, i * 15 - 90), i % 2 ? 1 : 2.4])), pop("pop", { scale: 1.24 }), 0.6);
  shape("flower-shape", "Petals spin", P, Array.from({ length: 6 }, (_, i) => polar(24, 24, 11.6, i * 60)).map((_, i) => { const a = polar(24, 24, 11.2, i * 60 - 30), b = polar(24, 24, 11.2, i * 60 + 30); return `${i ? "" : `M${n(a[0])} ${n(a[1])} `}A8.9 8.9 0 1 1 ${n(b[0])} ${n(b[1])}`; }).join(" ") + " Z", spin("rustle", { duration: 1000 }), 0.8, "plant");
  shape("teardrop", "Drips", S, "M24 3.6 A3 3 0 0 1 26.2 4.7 C33 13.6 39.4 21.4 39.4 29.4 A15.4 15.4 0 0 1 8.6 29.4 C8.6 21.4 15 13.6 21.8 4.7 A3 3 0 0 1 24 3.6 Z", { verb: "slide", part: "shape", by: [0, 4], hold: 40, sfx: "drop" }, 0.4, "water");
  shape("crescent", "Rocks to sleep", V, "M22.3 4.1 A20 20 0 1 0 43.6 28 A16 16 0 0 1 22.3 4.1 Z", rock("hoot", { amp: 10, cycles: 2 }));
  shape("spade", "Flips like a card", I, "M24 3.4 C27 9.6 42.6 17.2 42.6 27.4 A9 9 0 0 1 27.4 33.6 C27.6 38 29.2 40.6 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.6 20.4 38 20.6 33.6 A9 9 0 0 1 5.4 27.4 C5.4 17.2 21 9.6 24 3.4 Z", rock("snip", { cycles: 1 }), 0.4, "paper");
  shape("club", "Flips like a card", G, "M24 3.6 A9.4 9.4 0 0 1 32.2 17.6 A9.4 9.4 0 1 1 27.4 32.8 C27.6 37.4 29.2 40.4 31.4 42 A1.4 1.4 0 0 1 30.6 44.6 H17.4 A1.4 1.4 0 0 1 16.6 42 C18.8 40.4 20.4 37.4 20.6 32.8 A9.4 9.4 0 1 1 15.8 17.6 A9.4 9.4 0 0 1 24 3.6 Z", rock("rustle", { cycles: 1 }), 0.4, "paper");
  // Dashed outlines: nothing here yet.
  const dashes = (name, story, color, list, motion) => draw(name, "Basic shapes", story, color, 0.8, [["shape", list]], [motion]);
  dashes("circle-dashed", "Dashes run round", S, Array.from({ length: 8 }, (_, i) => thick(bow(24, 24, 17.6, i * 45 - 12, i * 45 + 12, 4), 6.2, 2.4, 0.3)), spin("whistle", { duration: 1100 }));
  dashes("square-dashed", "Edges blink, waiting for something", V, [[[5.6, 14.4], [5.6, 9, 4], [9, 5.6, 4], [14.4, 5.6]], [[20.4, 5.6], [27.6, 5.6]]].flatMap((p) => [0, 90, 180, 270].map((a) => thick(turn(p, a), 6.2, 2.4, 2))), pop("beep", { beats: 2, gap: 200, scale: 1.08 }));

  // Two-tone shapes.
  const two = (name, story, color, size, parts, motion, more) => draw(name, "Basic shapes", story, color, size, parts, motion, more);
  two("circle-half", "Flips light and dark", I, 0.8, [["back", disc(24, 24, 19.8), "#FFE08A"], ["half", "M24 4.2 A19.8 19.8 0 0 0 24 43.8 Z"]], [{ verb: "spin", part: "half", pivot: M, turns: 1, duration: 700, sfx: "click" }], { accent: "#FFE08A" });
  const left = [[24, 3.2, 0.4]];
  for (let i = 9; i > 4; i--) { const [x, y] = polar(24, 25.6, i % 2 ? 11.2 : 22.4, -90 + 36 * i); left.push([x, y, 0.4]); }
  two("star-half", "Half a star lights up", "#FFB931", 0.6, [["back", star(24, 25.6, 22.4), "#C9D2E0"], ["half", poly(left.map((p, i) => (i === 5 ? [24, 25.6 + 11.2, 0.2] : p)))]], [{ verb: "pop", part: "half", scale: 1.14, sfx: "sparkle" }], { accent: "#C9D2E0", body: "glass" });
  two("heart-half", "Half a heart beats", "#FF4D7D", 0.6, [["back", heart(24, 26, 2.72), "#C9D2E0"], ["half", `M24 ${n(26 + 6 * 2.72)} C${n(24 - 3.4 * 2.72)} ${n(26 + 3.6 * 2.72)} ${n(24 - 7 * 2.72)} ${n(26 + 0.8 * 2.72)} ${n(24 - 7 * 2.72)} ${n(26 - 2.4 * 2.72)} C${n(24 - 7 * 2.72)} ${n(26 - 6.6 * 2.72)} ${n(24 - 1.8 * 2.72)} ${n(26 - 7.4 * 2.72)} 24 ${n(26 - 3.6 * 2.72)} Z`]], [{ verb: "pop", part: "half", scale: 1.1, tone: "beat", beats: 2, gap: 190 }], { accent: "#C9D2E0", body: "creature" });
  const side = (c) => mixed(c, "#101430", 0.2), top = (c) => mixed(c, "#ffffff", 0.42);
  two("cube", "Lid tips up", O, 1.2, [["left", poly([[5, 14.6], [24, 25], [24, 45], [5, 34.6]], 2.4)], ["right", poly([[43, 14.6], [24, 25], [24, 45], [43, 34.6]], 2.4), side(O)], ["top", poly([[24, 3.4], [43, 13.8], [24, 24.2], [5, 13.8]], 2.4), top(O)]], [{ verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "hard" }], { body: "wood" });
  two("cylinder", "Top presses down", S, 1, [["can", "M7 10.6 V37 A17 7 0 0 0 41 37 V10.6 Z"], ["top", "M7 10.6 A17 7 0 1 0 41 10.6 A17 7 0 1 0 7 10.6 Z", top(S)]], [{ verb: "press", part: "top", depth: 2, sfx: "clink" }], { body: "metal" });
  two("cone", "Wobbles on its base", G, 1, [["cone", "M26.7 5.2 L41.6 34.6 C42 41 34 44 24 44 C14 44 6 41 6.4 34.6 L21.3 5.2 A3 3 0 0 1 26.7 5.2 Z"], ["rim", "M6.4 35 A17.6 6 0 0 0 41.6 35 L40.2 32.2 A16.4 5.4 0 0 1 7.8 32.2 Z", top(G)]], [{ verb: "ring", part: "cone", pivot: [24, 42], amp: 7, cycles: 3, tone: "none", sfx: "rattle", lag: { part: "rim", pivot: [24, 42], amp: 7 } }], { body: "plastic" });
  two("pyramid-shape", "Side slides open", Y, 2.4, [["left", poly([[25, 4, 2], [27, 43.4], [3.6, 34.6]], 3)], ["right", poly([[25, 4, 2], [44.6, 33.6], [27, 43.4]], 3), side(Y)]], [{ verb: "slide", part: "right", by: [2, 1.4], hold: 160, material: "drawer" }], { body: "stone" });
  two("shapes", "Three shapes hop in turn", P, 0.7, [["square", box(4.6, 25.4, 18.4, 18.4, 4), S], ["dot", disc(34.8, 34.6, 9.4), Y], ["tip", poly([[24, 3.4], [35, 21.8], [13, 21.8]], 3.4)]], ["tip", "dot", "square"].map((part, i) => ({ verb: "slide", part, by: [0, -3.4], hold: 30, delay: i * 120, sfx: ["pop", "bubble", "chop"][i] })), { accent: S });

  // ---------- written signs ----------
  const sign = (name, story, color, strokes, motion, { w = 8, extra = [], size = 0.8, end = 2.8, bend = 0.8 } = {}) => draw(name, "Basics", story, color, size, [["sign", union(strokes.map((p) => thick(p, w, end, bend)), extra)]], [{ part: "sign", ...motion }]);
  const pop2 = (sfx, scale = 1.14) => ({ verb: "pop", scale, sfx }), sway = (sfx, o = {}) => ({ verb: "ring", pivot: M, amp: 11, cycles: 2, tone: "none", sfx, ...o });
  const pair = (name, story, color, stroke, sfx, w = 7.4) => draw(name, "Basics", story, color, 0.7, [["left", thick(stroke, w, 2.6, 1.6)], ["right", thick(stroke.map(([x, y, r]) => [48 - x, y, r]), w, 2.6, 1.6)]], [{ verb: "slide", part: "left", by: [-3, 0], hold: 90, sfx }, { verb: "slide", part: "right", by: [3, 0], hold: 90, sfx: "none" }]);
  pair("braces", "Braces spread open", "#EC4899", [[19.6, 6.6], [15.6, 6.8, 3], [12.8, 10, 3], [12.8, 18.4, 3], [6.4, 24, 1.4], [12.8, 29.6, 3], [12.8, 38, 3], [15.6, 41.2, 3], [19.6, 41.4]], "typing");
  pair("brackets", "Brackets spread open", S, [[19, 6.8], [8.6, 6.8, 2.4], [8.6, 41.2, 2.4], [19, 41.2]], "click");
  pair("parentheses", "Parentheses spread open", G, bow(27, 24, 20.4, 236, 124, 14), "boing");
  sign("less-than", "Points to the smaller one", T, [[[39.6, 7.6], [10.6, 24], [39.6, 40.4]]], { verb: "slide", by: [-4, 0], hold: 60, sfx: "squish" }, { w: 9.4, bend: 2 });
  sign("greater-than", "Points to the bigger one", O, [[[8.4, 7.6], [37.4, 24], [8.4, 40.4]]], { verb: "slide", by: [4, 0], hold: 60, sfx: "boing" }, { w: 9.4, bend: 2 });
  sign("not-equal", "Shakes its head: not the same", R, [[[33, 4.6], [15, 43.4]]], sway("deny", { style: "rattle", amp: 9, cycles: 4, sfx: "buzz" }), { w: 6.6, extra: [box(5, 12.4, 38, 8.6, 3.6), box(5, 27, 38, 8.6, 3.6)] });
  sign("plus-minus", "Give or take a little", V, [], pop2("query"), { extra: [poly([[20, 3.6], [28, 3.6], [28, 12.4, 1], [36.8, 12.4], [36.8, 20.4], [28, 20.4, 1], [28, 29.2], [20, 29.2], [20, 20.4, 1], [11.2, 20.4], [11.2, 12.4], [20, 12.4, 1]], 2.8), box(8.6, 34.8, 30.8, 8.4, 3.4)] });
  const wave = (y) => [[6, y + 3], ...bow(14.4, y + 3, 7.4, -170, -40, 6), [24, y], ...bow(33.6, y - 3, 7.4, 140, 10, 6), [42, y - 3]];
  sign("tilde", "Ripples", S, [wave(24)], sway("water", { amp: 12, cycles: 3 }), { w: 8.6 });
  sign("approximate", "Close enough, it ripples", P, [wave(15), wave(33)], sway("water", { amp: 8, cycles: 4 }), { w: 7.8 });
  sign("square-root", "Finds the root", G, [[[4.8, 25.6], [11.4, 25.6], [18.6, 40], [27.4, 8], [43.4, 8]]], { verb: "slide", by: [0, -3.4], hold: 60, sfx: "query" }, { w: 7.6, bend: 1.6 });
  sign("pi", "Rolls like a circle", V, [[[5.6, 9.8], [42.4, 9.8]], [[16.4, 12], [15.4, 30, 4], [10.4, 40.6]], [[31.4, 12], [31.4, 35, 5], [40.4, 39.8]]], sway("jingle"), { w: 7.8 });
  sign("sigma", "Adds it all up", I, [[[38.4, 13], [38.4, 7.6], [10.4, 7.6], [25, 24], [10.4, 40.4], [38.4, 40.4], [38.4, 35]]], pop2("add"), { w: 7.8, bend: 1.4 });
  sign("omega", "Swells, round and calm", O, [[[5.6, 40.4], [16.8, 40.4, 1], [16.6, 36, 1], ...bow(24, 21.4, 14.4, 120, 420, 24), [31.4, 36, 1], [31.2, 40.4, 1], [42.4, 40.4]]], pop2("reed"), { w: 7.4 });
  sign("euro-sign", "Spins like a coin", S, [bow(27.4, 24, 16, -54, -306, 22), [[4.6, 19.2], [28.4, 19.2]], [[4.6, 28.8], [26.4, 28.8]]], { verb: "spin", pivot: M, turns: 1, duration: 800, sfx: "jingle" }, { w: 6.6, size: 0.4 });
  sign("pound-sign", "Pays up", V, [[...bow(26.6, 15.6, 9.6, -12, -180, 12), [17, 31, 3], [11.6, 40.6, 1], [38, 40.6]], [[9.6, 26.4], [30.4, 26.4]]], sway("bike-bell"), { w: 7, size: 0.5 });
  sign("yen-sign", "Pays with a coin", R, [[[8.8, 5.8], [24, 23.4], [39.2, 5.8]], [[24, 22], [24, 43]], [[11.6, 26.4], [36.4, 26.4]], [[11.6, 35], [36.4, 35]]], { verb: "press", depth: 2, sfx: "coin" }, { w: 6.4, size: 0.4 });
  sign("rupiah-sign", "Lands like a coin", G, [[[7.4, 38.6], [7.4, 7.4], [14, 7.4], ...bow(14.4, 15, 7.6, -85, 85, 9), [8, 22.6]], [[14.4, 23.4], [21.6, 38.6]], [[29.4, 17.6], [29.4, 43.4]], [...bow(35.4, 25, 6.4, -180, 180, 18)]], { verb: "slide", by: [0, -4], hold: 40, sfx: "coin" }, { w: 6.2, size: 0.5, end: 2.2 });
  sign("bitcoin-sign", "Spins up", "#F7931A", [[[12, 8.4], [25, 8.4], ...bow(25.4, 16, 7.6, -80, 80, 8), [16, 23.8]], [[16, 23.8], [27, 23.8], ...bow(27.6, 31.6, 7.8, -80, 80, 8), [12, 39.6]], [[15.8, 9], [15.8, 39]], [[20, 3.4], [20, 8]], [[27.4, 3.4], [27.4, 8]], [[20, 40], [20, 44.6]], [[27.4, 40], [27.4, 44.6]]], { verb: "spin", pivot: M, turns: 1, duration: 700, sfx: "jingle" }, { w: 5.8, size: 0.4, end: 2 });
  sign("cent-sign", "Drops like small change", O, [bow(24.6, 24, 13, -52, -308, 20), [[24.6, 3.8], [24.6, 11]], [[24.6, 37], [24.6, 44.2]]], { verb: "slide", by: [0, -4], hold: 30, sfx: "clink" }, { w: 7.4, size: 0.3 });
  sign("ampersand", "Ties two things together", P, [[[41, 41.4], [15.4, 14.6, 7], ...bow(21.4, 12, 6.4, 170, 390, 9), [11.4, 26.8, 7], ...bow(16.4, 33, 7.8, 214, 60, 8), [33.4, 33.6, 8], [37.6, 24.6]]], sway("skate"), { w: 7, bend: 7 });
  sign("pilcrow", "Starts a new paragraph", I, [[[23.4, 9], [23.4, 42.6]], [[35, 9], [35, 42.6]]], { verb: "slide", by: [3.4, 0], hold: 60, sfx: "typing" }, { w: 6.4, extra: ["M20 4.8 H39.4 A3 3 0 0 1 39.4 11.6 H26.6 V27 H20 A11.1 11.1 0 0 1 20 4.8 Z"] });
  const small = (name, story, color, y, sfx) => draw(name, "Basics", story, color, 0.6, [["base", union(thick([[6.6, y], [27, y + 27]], 8, 2.8), thick([[27, y], [6.6, y + 27]], 8, 2.8))], ["digit", thick([...bow(37.4, 0, 5, -165, 35, 8).map(([a, b]) => [a, b + (y > 10 ? 8.4 : 32.4)]), [32.6, y > 10 ? 20 : 44], [43.4, y > 10 ? 20 : 44]], 5, 2, 0.6), O]], [{ verb: "slide", part: "digit", by: [0, y > 10 ? -3.4 : 3.4], hold: 90, sfx }], { accent: O });
  small("superscript", "Little two floats up", S, 14.6, "chirp"); small("subscript", "Little two sinks down", V, 6, "drop");
  const RING = (a, b) => `${disc(24, 24, a)} M24 ${n(24 - b)} A${b} ${b} 0 1 1 24 ${n(24 + b)} A${b} ${b} 0 1 1 24 ${n(24 - b)} Z`;
  const mk = (name, story, color, pts, sfx, w) => draw(name, "Basics", story, color, 0.7, [["ring", RING(20.6, 15.4)], ["letter", union(pts.map((p) => thick(p, w, 2, 0.8)))]], [{ verb: "press", part: "letter", depth: 1.6, sfx }, { verb: "pop", part: "ring", scale: 1.06, delay: 60, sfx: "none" }]);
  mk("copyright", "Stamps down", S, [bow(24.6, 24, 7.4, -48, -312, 14)], "chop", 5.4);
  mk("registered", "Stamps down", R, [[[19.2, 32.4], [19.2, 16], [25, 16], ...bow(25.2, 20.4, 4.4, -80, 80, 6), [19.6, 24.8]], [[25, 25.4], [29.8, 32.4]]], "click", 4.6);

  // Digits, big and plain. They ring up the scale like the ones on buttons.
  for (let d = 0; d <= 9; d++) { const K = STROKES[String(d)], m = K.step(false); draw(`number-${d}`, "Basic numbers", "Rings its note", K.col[0], 0.8, [["sign", union(K.s.map((s) => thick(s.map(([x, y]) => [24 + x * 4.5, 24 + y * 4.5]), d === 8 ? 7.8 : 8.8, 3, 1)))]], [{ ...m, part: "sign", pivot: M }]); }
};
