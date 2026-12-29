// Everyday things with a mark: book-plus, clipboard-check, camera-off, message-square-x.
// Most reuse the drawing of the icon we already have (bookmark-plus is `bookmark` with a badge), so the pair looks alike.
import { disc, box, poly, thick, cap, union } from "./shape.mjs";

export default async ({ add, draw, icons, BASES, layer, stack, shades, solid }) => {
  // Which part sits in which, read from the drawing (an icon with its own play() lists no parts).
  const nesting = (i) => { const out = {}; for (const s of [i.svg, i.glyph, i.line]) { const open = []; for (const [, end, tag, attrs, shut] of s.matchAll(/<(\/?)([\w-]+)([^>]*?)(\/?)>/g)) { if (end) { open.pop(); continue; } const p = attrs.match(/data-part="([^"]+)"/)?.[1]; if (p) out[p] ??= open.findLast(Boolean) ?? null; if (!shut) open.push(p); } } return out; };
  // A base from an icon that exists. step: the one short move it makes under its mark.
  const from = async (icon, base) => {
    const i = (await import(`../../studio/icons/${icon}.js`)).default, inside = nesting(i), own = [...new Set([...Object.keys(i.parts ?? {}), ...Object.keys(inside)])], taken = ["mark", "face", "hands", "shackle"].filter((p) => own.includes(p)), name = (p) => (taken.includes(p) ? `${p}0` : p);
    const wrap = (s) => `<g data-part="base">${taken.reduce((t, p) => t.replaceAll(`data-part="${p}"`, `data-part="${p}0"`), s.replace(/<svg[^>]*>|<\/svg>|<!--.*?-->/g, "").replace(/\s*\n\s*/g, ""))}</g>`;
    const parts = { base: null, ...Object.fromEntries(own.map((p) => [name(p), i.parts?.[p] ?? inside[p] ? name(i.parts?.[p] ?? inside[p]) : "base"])) };
    return { color: i.color, accent2: i.accent, on: "disc", at: [35.6, 34.6], ...base, draw: () => ({ svg: wrap(i.svg), glyph: wrap(i.glyph), line: wrap(i.line).replaceAll('class="s ac"', 'class="s a2"'), parts, steps: [base.step].flat().map((s) => ({ ...s, part: name(s.part ?? "base") })), back: ["base"] }) };
  };
  const swing = (sfx, amp = 7, more = {}) => ({ verb: "ring", pivot: [24, 24], amp, cycles: 1, tone: "none", sfx, ...more }), move = (by, more) => ({ verb: "slide", by, hold: 50, ...more }), push = (more = {}) => ({ verb: "press", depth: 1.6, ...more });
  const set = (group, key, base, kinds, over = {}) => { BASES[key] = base; for (const k of kinds.split(" ").filter(Boolean)) add(`${key}-${{ up: "arrow-up", down: "arrow-down" }[k] ?? k}`, group, key, { settings: "gear" }[k] ?? k, over[k]); };

  // ---------- drawings of our own ----------
  const own = (base, parts) => ({ on: "disc", at: [35.6, 34.6], ...base, draw: (C) => { const ls = parts(C); return { ...stack(...ls.map(([p, l]) => (l.svg ? l : layer(p, C, l)))), parts: Object.fromEntries(ls.map(([p, , up]) => [p, up ?? null])), steps: [base.step].flat(), back: ls.filter(([, , up]) => !up).map(([p]) => p) }; } });
  const D = "Basic documents", L = "Basic places & time", H = "Basic shopping", E = "Basic devices", T = "Basic tools", X = "Basic messages";
  const book = own({ color: "#7C5CFF", body: "paper", size: 1.1, label: "Book", noun: "Cover lifts", step: { verb: "open", part: "cover", hinge: [7, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper" } }, () => [["pages", { main: "M12 31 H41 V42.4 A1.6 1.6 0 0 1 39.4 44 H12 A6.5 6.5 0 0 1 12 31 Z", lt: [box(11, 35, 29, 5, 2.4)] }], ["cover", { main: "M12 4 H37 A4 4 0 0 1 41 8 V32 A2.6 2.6 0 0 1 38.4 34.6 H12.4 C9.4 34.6 7.4 35.8 6 38 V10 A6 6 0 0 1 12 4 Z", lt: [box(14, 11.4, 19, 8.6, 2.6)] }]]);
  const note = own({ color: "#FFBE2E", body: "paper", size: 0.5, label: "Sticky note", noun: "Note peels up", step: { verb: "open", part: "note", hinge: [24, 5], mode: "fold", fold: 0.86, hold: 60, material: "paper" } }, (C) => [["note", { main: "M10.4 5 H37.6 A5.4 5.4 0 0 1 43 10.4 V37.6 A5.4 5.4 0 0 1 37.6 43 H18.6 L5 29.4 V10.4 A5.4 5.4 0 0 1 10.4 5 Z", lt: ["M5 29.4 H14.2 A4.4 4.4 0 0 1 18.6 33.8 V43 Z"], ko: [cap(13.4, 14.6, 34.6, 14.6, 3.2), cap(13.4, 21.6, 28, 21.6, 3.2)].map((d) => `<path class="ko" d="${d}"/>`).join(""), dt: `<path d="M13.4 14.6 H34.6 M13.4 21.6 H28"/>`, detail: [cap(13.4, 14.6, 34.6, 14.6, 3), cap(13.4, 21.6, 28, 21.6, 3)].map((d) => `<path d="${d}" fill="${C.shade}"/>`).join("") }]]);
  const bot = own({ color: "#2FA8F0", body: "metal", size: 0.8, label: "Bot", noun: "Head tilts", step: { verb: "ring", part: "bot", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "motor" } }, () => [["bot", { main: [cap(24, 6, 24, 13, 4), disc(24, 6.4, 4), box(1.8, 21, 9, 13, 4), box(37.2, 21, 9, 13, 4), box(6, 12, 36, 31, 9)], lt: [disc(16.8, 25, 3.7), disc(31.2, 25, 3.7), cap(18, 35, 30, 35, 3.8)] }]]);
  const gem = own({ color: "#22B8F0", body: "glass", size: 0.4, label: "Diamond", noun: "Gem glints", step: { verb: "ring", part: "gem", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "sparkle" } }, () => { const cuts = [[[3.6, 18.4], [44.4, 18.4]], [[16.4, 18.4], [24, 42]], [[31.6, 18.4], [24, 42]], [[16.4, 18.4], [24, 6]], [[31.6, 18.4], [24, 6]]]; return [["gem", { main: poly([[12.6, 5.4], [35.4, 5.4], [45.4, 18.6], [24, 44], [2.6, 18.6]], 3.4), ko: cuts.map(([a, b]) => `<path class="ko" d="${cap(...a, ...b, 1.9)}"/>`).join(""), dt: `<path d="${cuts.map(([a, b]) => `M${a.join(" ")} L${b.join(" ")}`).join(" ")}"/>`, detail: cuts.map(([a, b]) => `<path d="${cap(...a, ...b, 1.6)}" fill="#fff" opacity=".6"/>`).join("") }]]; });
  const brief = own({ color: "#B9743F", body: "leather", size: 1.2, label: "Briefcase", noun: "Case swings", step: { verb: "ring", part: "case", pivot: [24, 6], amp: 6, cycles: 1, tone: "none", sfx: "squeak" } }, () => [["case", { main: ["M15 15 V10.4 A6 6 0 0 1 21 4.4 H27 A6 6 0 0 1 33 10.4 V15 H28.6 V10.6 A1.8 1.8 0 0 0 26.8 8.8 H21.2 A1.8 1.8 0 0 0 19.4 10.6 V15 Z", box(3.6, 12.6, 40.8, 29, 5)], lt: [box(19.6, 23, 8.8, 7.6, 2.6)], ko: `<path class="ko" d="${cap(5, 25, 17, 25, 2.4)}"/><path class="ko" d="${cap(31, 25, 43, 25, 2.4)}"/>`, dt: `<path d="M4 25 H19 M29 25 H44"/>`, detail: `<path d="M4 25 H19 M29 25 H44" stroke="#6E4120" stroke-width="2" fill="none"/>` }]]);
  const bulb = own({ color: "#FFB81C", body: "glass", size: 0.5, label: "Bulb", noun: "Bulb swings", under: "clink", step: { verb: "ring", part: "bulb", pivot: [24, 44], amp: 8, cycles: 1, tone: "none", sfx: "clink" } }, (C) => [["bulb", (({ svg, glyph, line }) => Object.fromEntries(Object.entries({ svg, glyph, line }).map(([k, v]) => [k, `<g data-part="bulb">${v}</g>`])))(stack(layer("", { ...C, base: "#8C99AA", shade: "#66738A" }, { main: [box(17, 32, 14, 10.6, 3.6)] }), layer("", C, { main: "M24 3.4 A15.4 15.4 0 0 1 39.4 18.8 C39.4 25 35.4 27.8 33.6 32 A3.4 3.4 0 0 1 30.4 34.2 H17.6 A3.4 3.4 0 0 1 14.4 32 C12.6 27.8 8.6 25 8.6 18.8 A15.4 15.4 0 0 1 24 3.4 Z", lt: [thick([[19, 21], [22, 24.6], [26, 24.6], [29, 21]], 3, 1.4)] })))]]);
  const RUNE = union([[[11.6, 13.8], [35.4, 34]], [[35.4, 34], [24, 43.4]], [[24, 43.4], [24, 4.6]], [[24, 4.6], [35.4, 14]], [[35.4, 14], [11.6, 34.2]]].map((p) => thick(p, 6.4, 3)));
  const blue = own({ color: "#2F80ED", body: "ui", size: 0.6, label: "Bluetooth", noun: "Rune pulses", under: "beep", at: [36, 35.4], step: { verb: "pop", part: "rune", scale: 1.08, sfx: "beep" } }, () => [["rune", { main: RUNE }]]);
  const zap = own({ color: "#FFB81C", body: "ui", size: 0.8, label: "Zap", noun: "Bolt jolts", leaning: false, step: { verb: "slide", part: "bolt", by: [0, 3], hold: 30, sfx: "buzz" } }, () => [["bolt", { main: poly([[29, 2.6], [7.4, 27], [21.6, 28.2, 1], [18.6, 45.6], [40.6, 20.4], [26.4, 19.4, 1]], 3.2) }]]);
  const SQUARE = "M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z";
  const bubble = { color: "#16B8A6", body: "ui", size: 1.1, label: "Message square", at: [24, 19.8], k: 1.62, on: "face", noun: "Bubble swells", under: "bubble", draw: (C) => ({ svg: `<g data-part="bubble">${solid(SQUARE, C, 1.8)}`, glyph: `<g data-part="bubble"><path d="${SQUARE}"/>`, line: `<g data-part="bubble"><path class="s" d="${SQUARE}"/>`, close: "</g>", parts: { bubble: null }, steps: [{ verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "bubble" }], back: [], inside: "bubble" }) };

  const bare = (key, name, group, story) => add(name ?? key, group, key, null, { noun: story, under: undefined });

  // ---------- documents ----------
  set(D, "book", book, "plus minus x check search lock heart bookmark up down"); bare("book", null, D, "Cover lifts and falls shut");
  set(D, "bookmark", await from("bookmark", { body: "paper", size: 0.8, noun: "Ribbon drops", at: [36.4, 32], step: { ...move([0, 3], { material: "drawer" }), part: "ribbon" } }), "plus minus x check off");
  set(D, "clipboard", await from("clipboard", { body: "wood", size: 0.9, noun: "Clip snaps", step: { ...move([0, -2], { material: "stapler" }), part: "clip" } }), "plus minus x check clock edit heart search");
  set(D, "sticky-note", note, "plus minus x check edit off"); bare("sticky-note", null, D, "Peels up and sticks back down");
  set(D, "copy", await from("copy-pages", { body: "paper", size: 0.8, noun: "Pages shuffle", step: { ...move([-3, -3], { sfx: "rustle" }), part: "copy" } }), "minus x off");
  set(D, "list", await from("list-bullet", { body: "ui", size: 1.1, noun: "Lines slide", step: { ...move([2.5, 0], { material: "switch" }), part: "row1" } }), "plus minus x heart star clock search");
  set(D, "save", await from("save-disk", { body: "plastic", size: 0.6, noun: "Shutter clicks", step: { ...move([-3, 0], { material: "switch" }), part: "shutter" } }), "plus check x off");
  set(D, "printer", await from("printer", { body: "plastic", size: 1.8, noun: "Paper feeds", step: { ...move([0, 3], { material: "drawer" }), part: "page" } }), "check x off");
  for (const k of ["minus", "check", "up", "down", "edit", "search", "lock"]) add(`image-${{ up: "arrow-up", down: "arrow-down" }[k] ?? k}`, D, "image", k);

  set(D, "archive", await from("archive", { body: "paper", size: 1.4, noun: "Lid lifts", step: { ...move([0, -3], { material: "drawer" }), part: "lid" } }), "plus minus x check up down");

  // The members the older families still missed.
  const more = (group, base, kinds) => { for (const k of kinds.split(" ")) add(`${base}-${k}`, group, base, { settings: "gear" }[k] ?? k); };
  more("Alerts & status", "bell", "minus search lock heart"); more("Interface", "heart", "x check search lock"); more("Interface", "star", "x check"); more("Cloud & servers", "cloud", "minus search"); more("Cloud & servers", "server", "minus search off"); more("Browser & web", "browser", "minus off"); more("Time", "calendar", "search lock settings off"); more("Shopping", "cart", "heart off"); more("Media controls", "mic", "plus x check"); more("Folders", "folder", "off"); more("File actions", "file", "off");
  more("Access", "shield", "minus settings");

  // ---------- places and time ----------
  set(L, "map", await from("map", { body: "paper", size: 1.1, noun: "Map flutters", step: swing("rustle", 4) }), "plus minus x check search");
  set(L, "map-pin", await from("map-pin", { body: "plastic", size: 0.5, noun: "Pin hops", at: [36, 33], step: { ...move([0, -4], { sfx: "boing" }), part: "pin" } }), "plus minus x check search heart star off");
  set(L, "globe", await from("globe", { body: "metal", size: 1.2, noun: "Globe spins", step: { verb: "spin", part: "land", pivot: [24, 20], turns: 1, dir: -1, duration: 600, sound: "whoosh" } }), "plus x check lock clock search off");
  set(L, "home", await from("home", { body: "wood", size: 2.4, noun: "Door knocks", step: swing("chop", 3, { pivot: [24, 42] }) }), "plus minus x check lock heart search");
  set(L, "clock", await from("clock", { body: "metal", size: 0.8, noun: "Hands jump", step: { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 90, steps: 4 } }), "plus minus x check up down off");
  set(L, "alarm", await from("alarm-clock", { body: "metal", size: 0.7, noun: "Alarm rattles", step: { verb: "ring", part: "clock", pivot: [24, 44], style: "rattle", amp: 6, cycles: 3, tone: "none", sfx: "bike-bell" } }), "plus minus x check off");
  set(L, "flag", await from("flag", { body: "cloth", size: 1.2, noun: "Flag waves", at: [36, 34], step: { verb: "ring", part: "cloth", pivot: [9, 18], amp: 7, cycles: 2, tone: "none", sfx: "rustle" } }), "plus minus x check off");

  // ---------- shopping and money ----------
  set(H, "tag", await from("price-tag", { body: "paper", size: 0.5, noun: "Tag swings", step: swing("rustle", 11, { pivot: [24, 4.5] }) }), "plus minus x check off");
  set(H, "ticket", await from("ticket", { body: "paper", size: 0.6, noun: "Ticket flicks", step: swing("snip", 8) }), "plus minus x check star");
  set(H, "credit-card", await from("credit-card", { body: "plastic", size: 0.4, noun: "Card swipes", at: [36, 33], step: move([5, 0], { material: "zip" }) }), "plus minus x check lock off");
  set(H, "banknote", await from("banknote", { body: "paper", size: 0.5, noun: "Notes fan out", step: { ...swing("rustle", 8, { pivot: [5, 21.5] }), part: "note" } }), "plus minus x check up down");
  set(H, "bag", await from("shopping-bag", { body: "paper", size: 1.3, noun: "Bag swings", step: swing("rustle", 6, { pivot: [24, 7] }) }), "plus minus x check heart search");
  set(H, "diamond", gem, "plus minus x check"); bare("diamond", null, H, "Tips and glints");
  set(H, "briefcase", brief, "plus x check lock"); bare("briefcase", null, H, "Swings by its handle");
  set(H, "package", await from("package", { body: "paper", size: 1.4, noun: "Box thuds", step: push({ sfx: "chop" }) }), "minus search lock");

  // ---------- devices ----------
  set(E, "monitor", await from("monitor", { body: "plastic", size: 1.6, noun: "Screen wakes", under: "boot", step: push({ sfx: "boot" }) }), "plus check x play pause settings up down off");
  set(E, "laptop", await from("laptop", { body: "plastic", size: 0.9, noun: "Laptop taps", step: push({ sfx: "typing" }) }), "check x off");
  set(E, "smartphone", await from("smartphone", { body: "plastic", size: 0.5, noun: "Phone buzzes", at: [35, 34.6], step: swing("buzz", 5, { style: "rattle", cycles: 3 }) }), "plus check x lock settings off");
  set(E, "camera", await from("camera", { body: "metal", size: 0.8, noun: "Shutter snaps", step: push({ sfx: "shutter" }) }), "plus minus x check settings off");
  for (const k of ["plus", "minus", "x", "check"]) add(`video-${k}`, E, "video", k);
  for (const [key, icon, body, size, noun, step] of [["webcam", "webcam", "plastic", 0.6, "Lens looks round", swing("shutter", 6)], ["keyboard", "keyboard", "plastic", 1.1, "Keys clatter", push({ sfx: "typing" })], ["mouse", "computer-mouse", "plastic", 0.5, "Mouse clicks", push({ sfx: "click" })], ["headphones", "headphones", "plastic", 0.7, "Headphones sway", swing("music", 7, { pivot: [24, 6] })], ["radio", "radio", "wood", 1.1, "Radio crackles", swing("sizzle", 3, { style: "rattle", cycles: 3 })], ["router", "wifi-router", "plastic", 0.9, "Lights go out", push({ sfx: "beep" })], ["plug", "power-plug", "rubber", 0.7, "Plug pulls out", move([0, -3.4], { material: "switch" })]]) set(E, key, await from(icon, { body, size, noun, step }), "off");
  set(E, "bluetooth", blue, "x check off"); bare("bluetooth", null, E, "Pulses while it looks for friends");
  set(E, "wifi", await from("wifi", { body: "ui", size: 0.8, noun: "Waves pulse", at: [36.4, 35], step: { verb: "pop", scale: 1.08, origin: "50% 90%", sfx: "beep" } }), "plus x check lock settings warning");
  set(E, "volume", await from("volume", { body: "ui", size: 1.1, noun: "Speaker thumps", step: { verb: "pop", scale: 1.08, sfx: "music" } }), "plus minus");

  const cell = (d, c, k) => [k, { svg: `<g data-part="${k}">${solid(d, shades(c), 0.8)}</g>`, glyph: `<g data-part="${k}"><path d="${d}"/></g>`, line: `<g data-part="${k}"><path class="s ac" d="${d}"/></g>` }];
  const WINDOW = box(7, 14.8, 29.2, 18.4, 3), battery = (name, story, color, cells, sfx, mark) => {
    const C = shades(color), shell = layer("case", C, { main: ["M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z", box(2.8, 10.6, 37.6, 26.8, 6.4)], lt: [WINDOW] });
    shell.glyph = `<g data-part="case"><path d="M39 18.6 H42.4 A2.8 2.8 0 0 1 45.2 21.4 V26.6 A2.8 2.8 0 0 1 42.4 29.4 H39 Z"/><path d="${box(2.8, 10.6, 37.6, 26.8, 6.4)} ${poly([[7, 33.2], [36.2, 33.2], [36.2, 14.8], [7, 14.8]], 3)}"/></g>`; // the window is a true hole, so Glass shows the level
    const bars = mark ? [cell(mark, color, "cell1")] : cells ? [cell(box(9.6, 17.4, 6 * cells, 13.2, 2), color, "level")] : [], all = stack(shell, ...bars.map((b) => b[1]));
    draw(name, E, story, color, 0.7, [["case", ""]], [{ verb: "press", part: "case", depth: 1.4, sfx: bars.length ? "none" : sfx }, ...bars.map(([p], i) => ({ verb: "pop", part: p, scale: mark ? 1.25 : 1.12, origin: mark ? "50% 50%" : "0% 50%", delay: 90 + i * 110, sfx }))], { body: "plastic", ...(bars.length && { glass: { front: bars.map((b) => b[0]), back: ["case"] } }) });
    Object.assign(icons[name], { svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${all.svg}</svg>`, glyph: all.glyph, line: all.line, parts: { case: null, ...Object.fromEntries(bars.map(([p]) => [p, null])) } });
  };
  battery("battery-empty", "Shudders, nothing left", "#FF5263", 0, "deny"); battery("battery-low", "Nearly empty, it begs for power", "#FF8A3D", 1, "alert"); battery("battery-medium", "Half full", "#FFB020", 2, "beep"); battery("battery-high", "Nearly full", "#84CC16", 3, "chirp"); battery("battery-full", "Filled to the top", "#2FC274", 4, "success");
  battery("battery-charging", "Bolt jumps in", "#16B8C4", 1, "buzz", poly([[23.6, 14.6], [13.4, 25], [20.4, 25.4, 0.6], [19.4, 33.4], [29.8, 23], [22.8, 22.6, 0.6]], 1.2));
  battery("battery-warning", "Blinks a warning", "#FF5263", 1, "siren", `${cap(21.6, 18.4, 21.6, 24.4, 4)} ${disc(21.6, 29.6, 2.2)}`);
  set(E, "battery", await from("battery", { body: "plastic", size: 0.7, noun: "Battery drops", at: [36, 34], step: push({ sfx: "clink" }) }), "plus off");

  const signal = (name, story, color, on, sfx) => {
    const bar = (i) => box(3.4 + i * 10.8, 32.4 - i * 8.6, 8.8, 11.4 + i * 8.6, 3), stub = (i) => box(3.4 + i * 10.8, 38.4, 8.8, 5.4, 2.4), C = shades(color), G = shades("#B4BFCE");
    // A bar that is off is a short stub, so the level also reads in outline.
    const ls = [0, 1, 2, 3].map((i) => { const l = layer(`bar${i + 1}`, i < on ? C : G, { main: i < on ? bar(i) : stub(i) }); return [`bar${i + 1}`, i < on ? l : { ...l, line: l.line.replace('class="s"', 'class="s lt"') }]; }), all = stack(...ls.map((l) => l[1]));
    draw(name, E, story, color, 0.6, ls.map(([p]) => [p, ""]), ls.slice(0, on).map(([p], i) => ({ verb: "pop", part: p, scale: 1.14, origin: "50% 100%", delay: i * 100, sfx: i ? "none" : sfx })), on < 4 ? { glass: { front: ls.slice(0, on).map(([p]) => p), back: ls.slice(on).map(([p]) => p) } } : {});
    Object.assign(icons[name], { svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${all.svg}</svg>`, glyph: all.glyph, line: all.line });
  };
  signal("signal-low", "One bar pops up", "#FF8A3D", 1, "beep"); signal("signal-medium", "Two bars pop up", "#FFB020", 2, "query"); signal("signal-high", "Three bars pop up", "#2FC274", 3, "chirp"); signal("signal-full", "All four bars pop up", "#16B8C4", 4, "success");

  // ---------- tools ----------
  set(T, "layers", await from("layers", { body: "paper", size: 1, noun: "Sheets lift", step: { ...move([0, -4], { sfx: "swoosh" }), part: "top" } }), "plus minus x up down");
  set(T, "grid", await from("layout-grid", { body: "ui", size: 0.8, noun: "Tiles pop", at: [35, 35], step: { verb: "pop", part: "tl", scale: 1.16, tone: "pop" } }), "plus minus x check");
  set(T, "filter", await from("filter-funnel", { body: "plastic", size: 0.8, noun: "Funnel shakes", step: { ...swing("rattle", 5, { style: "rattle", pivot: [24, 37], cycles: 3 }), part: "funnel" } }), "plus minus x check edit off");
  const lens = await from("search", { body: "glass", size: 0.8, noun: "Lens looks round", step: move([-3, -2], { material: "whoosh" }) });
  set(T, "search", { ...lens, at: [37, 37] }, "check x code heart user");
  set(T, "eye", await from("eye-open", { body: "creature", size: 0.5, noun: "Eye blinks", at: [36, 33.6], step: { verb: "open", part: "eye", hinge: [24, 24], mode: "fold", fold: 0.2, hold: 30, material: "soft" } }), "plus check x");
  set(T, "trash", await from("trash-can", { body: "metal", size: 1.3, noun: "Lid clangs", step: { verb: "open", part: "lid", hinge: [35.5, 15], angle: 16, hold: 60, material: "hard" } }), "x check off");
  set(T, "pencil", await from("pencil-edit", { body: "wood", size: 0.4, noun: "Pencil scribbles", step: { ...move([4, 0], { sfx: "rasp" }), part: "pencil" } }), "plus minus x check off");
  set(T, "link", await from("link-chain", { body: "metal", size: 0.6, noun: "Links tug", step: { ...move([3, -3], { sfx: "clink" }), part: "link2" } }), "minus x check");
  set(T, "git-branch", await from("git-branch", { body: "ui", size: 1, noun: "Branch grows", step: { verb: "pop", part: "branch", scale: 0.6, origin: "8% 85%", tone: "pop" } }), "plus minus x check");
  set(T, "key", await from("key", { body: "metal", size: 0.4, noun: "Key jingles", step: swing("jingle", 8, { pivot: [10, 24] }) }), "plus x check off");
  set(T, "bot", bot, "plus minus x check off"); bare("bot", null, T, "Tilts its head and hums");
  set(T, "bulb", bulb, "plus check off"); bare("bulb", null, T, "Swings and lights an idea");
  set(T, "zap", zap, "off"); bare("zap", null, T, "Jolts");
  for (const [key, icon, body, size, noun, step, leaning] of [["flashlight", "flashlight", "metal", 0.6, "Switch clicks", push({ sfx: "click" })], ["megaphone", "megaphone", "plastic", 0.9, "Horn squawks", swing("trumpet", 6, { pivot: [14, 32] })], ["umbrella", "umbrella", "cloth", 1.2, "Umbrella sways", swing("rain", 6, { pivot: [24, 44] })], ["wrench", "wrench", "metal", 0.9, "Wrench turns", swing("clink", 12, { pivot: [13.75, 13.75] }), true], ["refresh", "refresh", "ui", 1, "Arrows turn", { verb: "spin", pivot: [24, 24], turns: 1, duration: 520, sound: "whoosh" }], ["repeat", "repeat", "ui", 1.1, "Loop turns", { verb: "spin", pivot: [24, 24], turns: 1, duration: 520, sound: "whirr" }]]) set(T, key, await from(icon, { body, size, noun, step, leaning }), "off");

  // ---------- messages ----------
  BASES["message-square"] = bubble;
  for (const k of ["text", "plus", "minus", "check", "x", "question", "warning", "code", "more", "quote", "heart", "star", "lock", "user", "search", "off"]) add(`message-square-${k}`, X, "message-square", k, { heart: { k: 1.5 }, star: { k: 1.4 }, lock: { k: 1.5 }, search: { k: 1.5 }, user: { k: 1.35 } }[k]);
  bare("message-square", null, X, "Bubble swells");
};
