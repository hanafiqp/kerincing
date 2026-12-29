// Marks made of strokes and small filled shapes: arrows, digits, money, play... Drawn around 0,0, about 8 units across.
// s: strokes (points). w: their width, 1 is normal. f: filled shapes. h: holes in them. d: lines drawn on them. dots: [x, y, r].
// h and d run the other way round than f, so they stay open holes in every style.
// step: how the mark moves. It gets the badge flag, because a small badge moves less than a sign on a face.
import { disc, box, poly, bow, oval, turn, place } from "./shape.mjs";

const o = (pts, deg) => turn(pts, deg, 0, 0), flip = (pts) => pts.map(([x, y, r]) => (r === undefined ? [-x, -y] : [-x, -y, r]));
const ARROW = [[[0, 4.1], [0, -3.7]], [[-3.5, -0.4], [0, -3.9], [3.5, -0.4]]], CHEV = [[[-3.7, 1.9], [0, -1.9], [3.7, 1.9]]], TWO = [[[-3.5, -0.1], [0, -3.5], [3.5, -0.1]], [[-3.5, 4.2], [0, 0.8], [3.5, 4.2]]];
const slide = (deg, far, near, more) => (badge) => { const [[x, y]] = o([[0, -(badge ? near : far)]], deg); return { verb: "slide", by: [+x.toFixed(1), +y.toFixed(1)], hold: 70, ...more }; };
const pop = (more = {}) => (badge) => ({ verb: "pop", scale: badge ? 1.3 : 1.2, ...more });
const sway = (more = {}) => () => ({ verb: "ring", pivot: "mid", amp: 14, cycles: 2, tone: "none", ...more });
const turnOnce = (more = {}) => () => ({ verb: "spin", pivot: "mid", turns: 1, duration: 620, ...more });
const press = (more = {}) => () => ({ verb: "press", depth: 1.8, ...more });
const B = "#5B7CFF", G = "#2FC274", R = "#FF5263", Y = "#FFC83D", O = "#FF8F4A", T = "#16B8C4", P = "#FF6FA5", V = "#9B6BFF", S = "#3F9BFF";

export const STROKES = {};
const mark = (name, col, says, step, drawing) => { STROKES[name] = { col: [col, Y, B], says, step, ...drawing }; };
const FLY = { up: "whistle", down: "drop", "up-right": "sent", "down-right": "swoosh", "down-left": "squish", "up-left": "wind" }; // left and right already sound different: they pan
for (const [name, deg, col] of [["up", 0, G], ["right", 90, S], ["down", 180, O], ["left", 270, V], ["up-right", 45, T], ["down-right", 135, B], ["down-left", 225, P], ["up-left", 315, R]]) {
  const small = deg % 90 ? 0.94 : 1, at = (pts) => o(pts, deg).map(([x, y]) => [x * small, y * small]);
  mark(name, col, "arrow darts", slide(deg, 5, 3.4, FLY[name] ? { sfx: FLY[name] } : { material: "whoosh" }), { s: ARROW.map(at) });
  if (deg % 90) continue;
  mark(`chevron-${name}`, col, "chevron nudges", slide(deg, 4.4, 3, { material: "switch" }), { s: CHEV.map(at) });
  mark(`chevrons-${name}`, col, "chevrons skip twice", (badge) => ({ ...slide(deg, 4, 2.6)(badge), beats: 2, sfx: "swoosh" }), { s: TWO.map(at) });
}
mark("play", G, "play pops", pop({ sfx: "chirp" }), { f: [poly([[-2.7, -4.4], [4.7, 0], [-2.7, 4.4]], 1.1)] });
mark("pause", O, "bars press in", press({ beats: 2, sfx: "pop" }), { f: [box(-3.6, -3.9, 2.7, 7.8, 0.9), box(0.9, -3.9, 2.7, 7.8, 0.9)] });
mark("stop", R, "block thuds", press({ sfx: "crunch" }), { f: [box(-3.4, -3.4, 6.8, 6.8, 1.4)] });
mark("record", R, "dot pulses", pop({ beats: 2, gap: 200, sfx: "beep" }), { f: [disc(0, 0, 3.3)] });
mark("percent", V, "percent tilts", sway({ sfx: "bubble" }), { s: [[[-3, 3.6], [3, -3.6]]], dots: [[-2.7, -2.4, 1.5], [2.7, 2.4, 1.5]] });
mark("dollar", G, "dollar chimes", pop({ sfx: "coin" }), { s: [[...bow(0, -1.85, 1.9, -24, -270, 10), ...bow(0, 1.9, 1.95, -90, 156, 10).slice(1)], [[0, -5], [0, -4]], [[0, 4], [0, 5]]], w: 0.84 });
mark("euro", S, "euro spins", turnOnce({ sfx: "jingle" }), { s: [bow(0.9, 0, 3.7, -52, -308, 16), [[-4.3, -1.2], [0.7, -1.2]], [[-4.3, 1.2], [0.1, 1.2]]], w: 0.72 });
mark("pound", P, "pound chimes", sway({ amp: 10, sfx: "coin" }), { s: [[...bow(0.7, -1.9, 2.2, -15, -180, 8), [-1.5, 1.5], [-2.7, 3.9], [3, 3.9]], [[-3.1, 0.7], [1.3, 0.7]]], w: 0.8 });
mark("divide", V, "dots hop", (badge) => ({ ...slide(0, 3, 2)(badge), sfx: "chirp" }), { s: [[[-3.9, 0], [3.9, 0]]], dots: [[0, -3.3, 1.1], [0, 3.3, 1.1]] });
mark("equal", T, "bars line up", slide(90, 4, 3, { sfx: "beep" }), { s: [[[-3.6, -1.8], [3.6, -1.8]], [[-3.6, 1.8], [3.6, 1.8]]] });
mark("slash", P, "slash cuts", sway({ sfx: "snip" }), { s: [[[-2.6, 4], [2.6, -4]]] });
mark("asterisk", P, "star twirls", turnOnce({ sfx: "sparkle" }), { s: [0, 60, 120].map((a) => o([[0, -4], [0, 4]], a)) });
mark("hash", O, "hash wiggles", sway({ style: "rattle", amp: 9, cycles: 3, sfx: "typing" }), { s: [[[-1.1, -4], [-2.1, 4]], [[2.1, -4], [1.1, 4]], [[-4, -1.6], [4, -1.6]], [[-4.2, 1.6], [3.8, 1.6]]], w: 0.74 });
mark("more", B, "dots bounce", (badge) => ({ ...slide(0, 3.6, 2.4)(badge), beats: 2, sfx: "bubble" }), { dots: [[-3.6, 0, 1.15], [0, 0, 1.15], [3.6, 0, 1.15]] });
mark("menu", B, "lines slide", slide(90, 4, 3, { sfx: "swoosh" }), { s: [[[-3.7, -3], [3.7, -3]], [[-3.7, 0], [3.7, 0]], [[-3.7, 3], [3.7, 3]]], w: 0.82 });
mark("power", G, "power hums on", press({ sfx: "boot" }), { s: [bow(0, 0.5, 3.6, -48, 228, 18), [[0, -4.4], [0, -0.6]]] });
mark("bookmark", R, "ribbon drops", slide(180, 4, 3, { material: "drawer" }), { f: [poly([[-3.1, -4.4], [3.1, -4.4], [3.1, 4.6, 0.7], [0, 2.1, 0.4], [-3.1, 4.6, 0.7]], 1)] });
mark("key", O, "key turns", sway({ amp: 24, cycles: 1, sfx: "jingle" }), { s: [bow(-2, 2, 2, 0, 360, 20), [[-0.5, 0.5], [3.8, -3.8]], [[2.2, -2.2], [3.9, -0.5]]], w: 0.84 });
mark("terminal", G, "cursor types", slide(90, 3.4, 2.4, { sfx: "typing" }), { s: [[[-3.7, -2.9], [-0.8, 0], [-3.7, 2.9]], [[0.7, 3], [3.9, 3]]] });
const TRAY = [[-4, 1.9], [-4, 4.1], [4, 4.1], [4, 1.9]];
mark("get", G, "arrow lands in the tray", slide(180, 3, 2, { sfx: "drop" }), { s: [[[0, -4.4], [0, 1.4]], [[-2.7, -1], [0, 1.6], [2.7, -1]], TRAY], w: 0.9 });
mark("put", B, "arrow leaves the tray", slide(0, 3, 2, { sfx: "sent" }), { s: [[[0, 1.6], [0, -4.2]], [[-2.7, -1.8], [0, -4.4], [2.7, -1.8]], TRAY], w: 0.9 });
mark("share", S, "share spreads", pop({ sfx: "sent" }), { s: [[[2.9, -3], [-2.9, 0], [2.9, 3]]], dots: [[2.9, -3, 1.55], [-2.9, 0, 1.55], [2.9, 3, 1.55]], w: 0.6 });
const U = [[0.9, -1.9], [2.3, -1.9], ...bow(2.4, 0, 1.9, -80, 80, 8), [2.3, 1.9], [0.9, 1.9]];
mark("link", G, "links pull tight", pop({ beats: 2, gap: 130, sfx: "clink" }), { s: [U, flip(U), [[-1.6, 0], [1.6, 0]]].map((p) => o(p, -45)), w: 0.76 });
mark("type", V, "letter types in", press({ sfx: "typing" }), { s: [[[-3.4, -2.2], [-3.4, -3.6], [3.4, -3.6], [3.4, -2.2]], [[0, -3.6], [0, 3.8]]], w: 0.92 });
mark("sort", T, "arrows swap", slide(0, 3.4, 2.4, { material: "zip" }), { s: [[[-2.3, 3.6], [-2.3, -3.6]], [[-4.2, -1.8], [-2.3, -3.7], [-0.4, -1.8]], [[2.3, -3.6], [2.3, 3.6]], [[4.2, 1.8], [2.3, 3.7], [0.4, 1.8]]], w: 0.76 });
mark("move", V, "arrows reach out", pop({ sfx: "swoosh" }), { s: [[[0, -4.4], [0, 4.4]], [[-4.4, 0], [4.4, 0]], ...[0, 90, 180, 270].map((a) => o([[-1.5, -3.1], [0, -4.6], [1.5, -3.1]], a))], w: 0.68 });
mark("maximize", T, "corners stretch", pop({ sfx: "whistle" }), { s: [[[0.7, -3.7], [3.7, -3.7], [3.7, -0.7]], [[-0.7, 3.7], [-3.7, 3.7], [-3.7, 0.7]], [[3.6, -3.6], [1, -1]], [[-3.6, 3.6], [-1, 1]]], w: 0.84 });
mark("minimize", O, "corners tuck in", pop({ scale: 0.84, sfx: "squish" }), { s: [[[1.1, -3.9], [1.1, -1.1], [3.9, -1.1]], [[-1.1, 3.9], [-1.1, 1.1], [-3.9, 1.1]], [[1.2, -1.2], [3.9, -3.9]], [[-1.2, 1.2], [-3.9, 3.9]]], w: 0.84 });
mark("activity", R, "pulse beats", pop({ beats: 2, gap: 180, sfx: "heartbeat" }), { s: [[[-4.7, 0.5], [-2.5, 0.5], [-1, -3.7], [1.3, 3.7], [2.6, 0.5], [4.7, 0.5]]], w: 0.86 });
mark("kanban", V, "cards drop", slide(180, 3.4, 2.4, { material: "stapler" }), { f: [box(-4.2, -4, 2.4, 7.8, 0.8), box(-1.2, -4, 2.4, 4.6, 0.8), box(1.8, -4, 2.4, 6.2, 0.8)] });
mark("bell", Y, "bell rings", sway({ amp: 18, cycles: 3, sfx: "bike-bell" }), { f: [place("M13 30 V21 A11 11 0 0 1 35 21 V30 L38.6 34.2 A2 2 0 0 1 37.1 37.5 H10.9 A2 2 0 0 1 9.4 34.2 Z", 24, 24, 0.255, 0, -0.2), place("M19.4 40.6 H28.6 A4.6 4.6 0 0 1 19.4 40.6 Z", 24, 24, 0.255, 0, -0.1)] });
mark("mail", S, "letter hops", (badge) => ({ ...slide(0, 4, 2.6)(badge), sfx: "rustle" }), { f: [box(-4.5, -3.4, 9, 6.8, 1.2)], d: [[[-2.9, -1.4], [0, 0.8], [2.9, -1.4]]], w: 0.62 });
mark("home", O, "house hops", pop({ sfx: "pop", origin: "50% 100%" }), { f: [poly([[0, -4.7, 0.9], [4.7, -0.7, 0.5], [3.5, -0.3, 0.2], [3.5, 4, 1], [-3.5, 4, 1], [-3.5, -0.3, 0.2], [-4.7, -0.7, 0.5]], 0.6)], h: [poly([[-1.05, 4, 0], [1.05, 4, 0], [1.05, 0.9], [-1.05, 0.9]], 0.8)] });
mark("phone", G, "phone rings", sway({ style: "rattle", amp: 14, cycles: 3, sfx: "phone-ring" }), { f: [place("M11.2 4.6 H15.4 A4 4 0 0 1 19.2 7.5 L21 14 A4 4 0 0 1 19.8 18 L16.6 20.8 A26 26 0 0 0 27.2 31.4 L30 28.2 A4 4 0 0 1 34 27 L40.5 28.8 A4 4 0 0 1 43.4 32.6 V36.8 A6.6 6.6 0 0 1 36.4 43.4 C19 42.2 5.8 29 4.6 11.6 A6.6 6.6 0 0 1 11.2 4.6 Z", 24, 24, 0.215, 0, 0)] });
mark("cart", S, "cart rolls", slide(90, 4.4, 3, { sfx: "rattle" }), { f: [place("M2.6 7.4 A2.6 2.6 0 0 1 5.2 4.8 H8.6 A4 4 0 0 1 12.4 7.6 L13.4 11 H38 A3.4 3.4 0 0 1 41.3 15.2 L38.4 27 A5 5 0 0 1 33.5 30.8 H18 A5 5 0 0 1 13.2 27.2 L8.4 10 H5.2 A2.6 2.6 0 0 1 2.6 7.4 Z", 22, 24, 0.235, 0, 0), disc(-0.9, 3.5, 1.05), disc(2.6, 3.5, 1.05)] });
mark("flag", R, "flag waves", sway({ amp: 9, cycles: 3, sfx: "rustle" }), { s: [[[-3.1, -4.2], [-3.1, 4.4]]], f: ["M-3.3 -4.3 C-1.6 -5.2 -0.2 -4.6 1 -4 C2.2 -3.4 3.2 -3.4 4.1 -3.8 V1.2 C3 1.8 1.8 1.6 0.6 1 C-0.6 0.4 -2 0.2 -3.3 1 Z"], w: 0.7 });
mark("camera", V, "shutter snaps", pop({ sfx: "shutter" }), { f: [poly([[-4.6, -2.6, 1.1], [-2.5, -2.6, 0.4], [-1.6, -4, 0.6], [1.6, -4, 0.6], [2.5, -2.6, 0.4], [4.6, -2.6, 1.1], [4.6, 3.7, 1.2], [-4.6, 3.7, 1.2]], 1)], h: [disc(0, 0.5, 1.75)] });
mark("trash", R, "lid rattles", sway({ style: "rattle", amp: 8, cycles: 3, sfx: "crunch" }), { f: [poly([[-3.4, -1.9, 0.3], [3.4, -1.9, 0.3], [2.8, 4.4, 1.1], [-2.8, 4.4, 1.1]], 1), box(-4.2, -4.2, 8.4, 1.9, 0.8)] });
mark("wifi", S, "waves pulse", pop({ origin: "50% 90%", beats: 2, gap: 170, sfx: "beep" }), { s: [bow(0, 3.2, 6.4, -138, -42, 12), bow(0, 3.2, 3.4, -140, -40, 10)], dots: [[0, 3, 1.15]], w: 0.84 });
mark("quote", P, "quotes hop", pop({ beats: 2, gap: 150, sfx: "bubble" }), { f: [-2.5, 2.2].map((x) => `M${x - 1.6} 0.4 V-1.4 A2.4 2.4 0 0 1 ${x + 0.8} -3.6 V-2 A1.2 1.2 0 0 0 ${x} -1.2 H${x + 0.9} A0.9 0.9 0 0 1 ${x + 1.8} -0.3 V2 A0.9 0.9 0 0 1 ${x + 0.9} 2.9 H${x - 0.7} A0.9 0.9 0 0 1 ${x - 1.6} 2 Z`) });
mark("bluetooth", S, "rune pulses", pop({ beats: 2, gap: 160, sfx: "beep" }), { s: [[[-2.4, -2.3], [2.3, 2.2], [0, 4.4], [0, -4.4], [2.3, -2.2], [-2.4, 2.3]]], w: 0.76 });
mark("bolt", Y, "bolt zaps", pop({ sfx: "buzz" }), {}); // drawn by make.mjs

// Digits step up the C major scale, so a row of steps plays a tune.
const NOTES = [523, 587, 659, 698, 784, 880, 988, 1047, 1175, 1319], digit = (d, s, w = 0.9) => mark(String(d), [B, S, T, G, Y, O, R, P, V, "#7A6BFF"][d], "number chimes", sway({ amp: 11, cycles: 1, tone: "bell", pitch: NOTES[d] }), { s, w });
const SIX = [[[1.5, -3.8], [-0.4, -2.6], [-1.8, -0.6], [-2.2, 1.3], ...bow(0, 1.5, 2.2, 176, -170, 16)]];
digit(0, [oval(0, 0, 2.3, 3.8)]); digit(1, [[[-1.7, -2.4], [0.5, -3.8], [0.5, 3.8]]], 1);
digit(2, [[...bow(0, -1.6, 2.2, -165, 35, 10), [-2.2, 3.7]], [[-2.2, 3.7], [2.5, 3.7]]]); digit(3, [[...bow(-0.2, -1.8, 1.95, -150, 90, 10), [-0.9, 0.1]], [[-0.9, -0.3], ...bow(-0.2, 1.75, 2.1, -90, 150, 10)]]);
digit(4, [[[1.3, 3.9], [1.3, -3.6]], [[1.3, -3.6], [-2.6, 1.7]], [[-2.6, 1.7], [3, 1.7]]]); digit(5, [[[2.1, -3.7], [-1.5, -3.7], [-1.8, -0.5], ...bow(-0.1, 1.4, 2.3, -115, 145, 12)]]);
digit(6, SIX); digit(7, [[[-2.4, -3.7], [2.5, -3.7], [-0.7, 3.8]]]); digit(8, [oval(0, -1.95, 1.75, 1.8), oval(0, 1.85, 2.1, 2)], 0.8); digit(9, SIX.map(flip));
