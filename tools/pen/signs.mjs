// Strokes drawn by hand, for signs whose outline is not one even band.
// name: { which shape of the line drawing: its stroke, [drawn, gap], or 0 to leave it out }
const left = (deg) => {
  const at = (a) => `${+(24 + 16.4 * Math.sin((a * Math.PI) / 180)).toFixed(2)} ${+(24 - 16.4 * Math.cos((a * Math.PI) / 180)).toFixed(2)}`, dots = [];
  for (let a = deg + 22.5; a < 350; a += 22.5) dots.push(`M${at(a - 0.4)} L${at(a + 0.4)}`);
  return { 0: dots.join(" "), 1: `M${at(0)} A16.4 16.4 0 ${+(deg > 180)} 1 ${at(deg)}` };
};
export const SIGNS = {
  "arrow-up-right": { 0: "M9 39 L39.5 8.5 M17 8.5 H39.5 V31" },
  "arrow-down-left": { 0: "M39 9 L8.5 39.5 M31 39.5 H8.5 V17" },
  "arrows-split": { 0: "M24 42.5 V28 L6.5 8 M6 19.5 V7.5 H18 M24 28 L41.5 8 M42 19.5 V7.5 H30" },
  "not-equal": { 0: "M6.5 16.7 H41.5 M6.5 31.3 H41.5 M31.6 5.6 L16.4 42.4" },
  pilcrow: { 0: "M24.5 41 V7 M35 41 V7 M41 7 H18.4 A9.4 9.4 0 0 0 18.4 25.8 H24.5" },
  infinity: { 0: "M24 24 C19.6 17.6 17 15.4 13.4 15.4 A8.6 8.6 0 0 0 13.4 32.6 C17 32.6 19.6 30.4 24 24 C28.4 17.6 31 15.4 34.6 15.4 A8.6 8.6 0 0 1 34.6 32.6 C32 32.6 30.2 31.6 28 29", 1: 0, 2: 0 },
  "dollar-sign": { 0: "M24 3.4 V8.8", 1: "M24 39.2 V44.6", 2: "M34 15.6 C32.6 11.2 28.8 8.8 24 8.8 C18.2 8.8 14 11.8 14 16.4 C14 21.2 18.2 22.6 24 24 C29.8 25.4 34 26.8 34 31.6 C34 36.2 29.8 39.2 24 39.2 C19.2 39.2 15.4 36.8 14 32.4" },
  "trending-up": { 0: "M5.5 34.5 L16.6 23.4 L24.4 31.2 L42 13.6 M30 13.2 H42.4 V25.6" },
  "trending-down": { 0: "M5.5 13.5 L16.6 24.6 L24.4 16.8 L42 34.4 M30 34.8 H42.4 V22.4" },
  "zoom-in": { 0: "M30.6 30.6 L41.6 41.6", 3: "M20 14.6 V25.4 M14.6 20 H25.4" },
  "zoom-out": { 0: "M30.6 30.6 L41.6 41.6", 3: "M14.6 20 H25.4" },
  "hash-tag": { 0: "M17 6.4 V41.6 M31 6.4 V41.6 M6.4 17 H41.6 M6.4 31 H41.6" },
  "cursor-text": { 0: "M12 6.5 C19 6.5 24 8 24 14 V34 C24 40 19 41.5 12 41.5 M36 6.5 C29 6.5 24 8 24 14 M24 34 C24 40 29 41.5 36 41.5" },
  "at-sign": { 0: "M32 16 V26 A5 5 0 0 0 42 26 V24 A18 18 0 1 0 35 38.2 M32 24 A8 8 0 1 1 16 24 A8 8 0 1 1 32 24 Z" },
  "arrows-cycle": { 0: "M8.6 18.4 A16.4 16.4 0 0 1 39.4 18.4 M32.1 15 L39.4 18.4 L42.8 11.1", 1: "M39.4 29.6 A16.4 16.4 0 0 1 8.6 29.6 M15.9 33 L8.6 29.6 L5.2 36.9" },
  maximize: { 0: "M27 21 L41.6 6.4 M31 6 H42 V17", 1: "M21 27 L6.4 41.6 M17 42 H6 V31" },
  minimize: { 0: "M42.6 5.4 L29 19 M28.7 8.6 V19.3 H39.4", 1: "M5.4 42.6 L19 29 M19.3 39.4 V28.7 H8.6" },
  minus: { 0: "M6 24 H42" },
  // The same edge drawn more than once: the gap is cut at the same place in each.
  "bug-edit": { 2: [43.3, 6.2], 3: [28.7, 6.2] }, "bug-search": { 2: [43.3, 6.2], 3: [28.7, 6.2] }, "bug-settings": { 2: [43.3, 6.2], 3: [28.7, 6.2] },
  envelope: { 0: [38.7, 6.4], 4: [49.7, 6.4] },
  passport: { 0: [26.7, 6.5], 3: [29, 6.5], 6: [29, 6.5] },
  // The case is one line, so there is room to see how full it is.
  ...Object.fromEntries(["charging", "empty", "full", "high", "low", "medium", "warning"].map((n) => [`battery-${n}`, { 2: 0 }])),
  sun: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i, "M24 5.4 V9.8"])),
  "tic-tac-toe": { 0: "M16.6 4.6 V43.4 M31.4 4.6 V43.4 M4.6 16.6 H43.4 M4.6 31.4 H43.4" },
  "sort-ascending": { 0: "M23.9 9.6 H31.3", 1: "M23.9 24 H37.3", 2: "M23.9 38.4 H43.3", 3: "M11 41.7 V6.6 M3.8 13.8 L11 6.6 L18.2 13.8" },
  "sort-descending": { 0: "M23.9 9.6 H43.3", 1: "M23.9 24 H37.3", 2: "M23.9 38.4 H31.3", 3: "M11 6.3 V41.4 M3.8 34.2 L11 41.4 L18.2 34.2" },
  "git-compare": { 0: "M12 11 V31.5 A5.5 5.5 0 0 0 17.5 37 H25 M19.2 31 L25 37 L19.2 43", 2: "M36 37 V16.5 A5.5 5.5 0 0 0 30.5 11 H23 M28.8 17 L23 11 L28.8 5" },
  "git-pull-request": { 0: "M36 37 V16 A5 5 0 0 0 31 11 H23 M28.8 17 L23 11 L28.8 5" },
  "git-pull-request-closed": { 2: "M31.6 6.6 L40.4 15.4 M40.4 6.6 L31.6 15.4" },
  "command-key": { 0: "M18 18 V12.5 A5.5 5.5 0 1 0 12.5 18 H35.5 A5.5 5.5 0 1 0 30 12.5 V35.5 A5.5 5.5 0 1 0 35.5 30 H12.5 A5.5 5.5 0 1 0 18 35.5 V18" },
  "code-braces": { 0: "M19 8 A5.5 5.5 0 0 0 13.5 13.5 V18 A4 4 0 0 1 11.8 21.2 L8 24 L11.8 26.8 A4 4 0 0 1 13.5 30 V34.5 A5.5 5.5 0 0 0 19 40", 1: "M29 8 A5.5 5.5 0 0 1 34.5 13.5 V18 A4 4 0 0 0 36.2 21.2 L40 24 L36.2 26.8 A4 4 0 0 0 34.5 30 V34.5 A5.5 5.5 0 0 1 29 40" },
  shuffle: { 0: "M5.5 14 H12.5 Q14.3 14 15.4 15.5 L27.4 32.5 Q28.5 34 30.3 34 H41 M35.8 28.8 L41 34 L35.8 39.2", 1: "M5.5 34 H12.5 Q14.3 34 15.4 32.5 L27.4 15.5 Q28.5 14 30.3 14 H41 M35.8 8.8 L41 14 L35.8 19.2" },
  "activity-pulse": { 0: "M6 26 H14 L20.2 9.6 L28 38.4 L33 26 H42" },
  "variable-x": { 2: "M30 16 L18 32 M16.8 17.2 H18.5 C20.5 17.2 21 18.2 21.7 19.4 L26.5 28.9 C27.3 30.2 28 30.8 29.5 30.8 H31.2" },
  // What is done is one arc; what is left is a row of dots, or every progress would be the same ring.
  "progress-25": left(90),
  "progress-50": left(180),
  "progress-75": left(270),
  equal: { 0: "M6.5 16.2 H41.5", 1: "M6.5 31.8 H41.5" },
  divide: { 0: "M6 24 H42" },
  "plus-minus": { 0: "M24 5 V27.8 M12.6 16.4 H35.4 M10 39 H38" },
  "exclamation-mark": { 0: "M24 5.5 V27.5" },
  "chevron-first": { 0: "M11 8.5 V39.5" },
  "chevron-last": { 0: "M37 8.5 V39.5" },
  sync: { 0: "M11.3 19.4 A13.5 13.5 0 0 1 34 15 L36.6 20.8 M38.7 11.4 L36.6 20.8 L29.4 19.4", 1: "M36.7 28.6 A13.5 13.5 0 0 1 14 33 L11.4 27.2 M9.3 36.6 L11.4 27.2 L18.6 28.6" },
  "rotate-left": { 0: "M34.6 14.4 A15 15 0 1 1 9.4 21.8 L13.4 12.2 M3.6 17.6 L13.4 12.2 L16.4 23" },
  "rotate-right": { 0: "M13.4 14.4 A15 15 0 1 0 38.6 21.8 L34.6 12.2 M44.4 17.6 L34.6 12.2 L31.6 23" },
  "history-clock": { 0: 0, 1: "M10.2 29.4 A15.7 15.7 0 1 0 12.1 15 L8.6 20 M8.4 13.4 L8.4 20.4 L15 17.8" },
  "petri-dish": { 0: 0 },
  mute: { 1: "M28.6 18.2 L40.2 29.8 M40.2 18.2 L28.6 29.8" },
  barometer: { 0: 0 },
  padding: { 0: [31, 6.6, "M14.5 8.5 H33.5 A6 6 0 0 1 39.5 14.5 V33.5 A6 6 0 0 1 33.5 39.5 H14.5 A6 6 0 0 1 8.5 33.5 V14.5 A6 6 0 0 1 14.5 8.5 Z"] },
  "number-3": { 0: "M15.6 11.4 A8.3 8.3 0 1 1 23 23.5 A8.8 8.8 0 1 1 15.3 36.6" },
  "number-6": { 0: "M31 6.8 C22.5 11.5 14.2 20 14.2 30.7 A9.7 9.7 0 1 0 33.6 30.7 A9.7 9.7 0 1 0 14.2 30.7" },
  "number-9": { 0: "M17 41.2 C25.5 36.5 33.8 28 33.8 17.3 A9.7 9.7 0 1 0 14.4 17.3 A9.7 9.7 0 1 0 33.8 17.3" },
  donut: { 0: [104.5, 6.5, "M43 24 A19 19 0 1 1 5 24 A19 19 0 1 1 43 24 Z"] },
};
// Closed on purpose: a gap would turn these into something else (an O into a C, a full ring into a part of one),
// or would open one of three equal dots.
export const SHUT = /^(letter-[a-z]|number-\d|progress-\d+|more-dots|signpost)$/;
// Thin things that are bodies, not strokes: one line each would leave a menu, a pin or nothing to know them by.
const names = `columns-3 columns-4 layout-columns layout-rows rows-3 rows-4 kanban-square accordion-ui dataset hair-comb fence
  phone-call funnel-chart chart-burndown chart-sankey harmonica pancakes satay pagoda dining-table rug stapler magnet magnet-field ladder screw beehive keris
  bacon pipeline knife crossed-swords ginger signpost signpost-wood test-tubes stacking-rings megaphone megaphone-off tie magnifier-germ coin-stack stamp
  towel-stack potted-plant rake cutlery surfboard cricket-bat baseball-bat skis lobster tic-tac-toe raft surgical-tools hands-clap hands-pray high-five handshake donut`;
export const KEEP = new RegExp(`^(${names.trim().split(/\s+/).join("|")})$`);
