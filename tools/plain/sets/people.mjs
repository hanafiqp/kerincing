// People, talk, hands and faces, animals, prizes.
import { P, R, C, dot, part, mv, pair, cut } from "../kit.mjs";

const n2 = (v) => +v.toFixed(2);
/** Upside down: a path of absolute M, L, C and Z. */
const flip = (d) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (_, x, y) => `${x} ${n2(48 - y)}`);
/** Points round a middle: every `step` degrees, from the top. */
const round = (cx, cy, r, count, from = 0) => Array.from({ length: count }, (_, i) => { const t = ((from + (i * 360) / count) * Math.PI) / 180; return [n2(cx + r * Math.sin(t)), n2(cy - r * Math.cos(t))]; });

// ---- a person, with a sign in the corner ----
const HEAD = part("head", C(20.5, 13.5, 8)), BODY = part("body", P("M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42"));
const GEAR = C(36, 36, 4.6) + P(round(36, 36, 4.6, 6).map(([x, y], i) => { const [a, b] = round(36, 36, 8.6, 6)[i]; return `M${x} ${y} L${a} ${b}`; }).join(" "));
const LOCK = R(28.5, 34.5, 15.5, 9.8, 2) + part("shackle", P("M31.8 34.5 V31.2 A4.4 4.4 0 0 1 40.6 31.2 V34.5"));
const CARD = R(27, 29.5, 17.5, 14, 3) + P("M27 36.5 H44.5");
const who = (sign, step, room) => ({ draw: [pair(BODY + HEAD, sign, { room })], motion: [{ verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle" }, { part: "mark", delay: 150, ...step }] });

// ---- speech bubbles; the sign stands in the middle, 24,21.5 ----
const BUBBLE = "M13 7 H35 A7 7 0 0 1 42 14 V29 A7 7 0 0 1 35 36 H23 L13.5 43 V36 H13 A7 7 0 0 1 6 29 V14 A7 7 0 0 1 13 7 Z";
const say = (mark, step) => ({ draw: [part("bubble", P(BUBBLE), part("mark", P(mark)))], motion: [{ verb: "pop", part: "bubble", scale: 1.08, origin: "20% 100%", sfx: "pop" }, { part: "mark", delay: 150, ...step }] });

// ---- telephones; the same handset as "phone" ----
const HANDSET = "M17 7 L21 16.5 L16 20.5 C18.3 25.5 22.5 29.7 27.5 32 L31.5 27 L41 31 L41 37 C41 39.6 38.8 41.7 36.2 41.5 C19.5 40.5 7.5 28.5 6 11.8 C5.8 9.2 7.9 7 10.5 7 Z";
const LOW = P(mv(HANDSET, { x: -1, y: 2 }));

const SLASH = P("M6.5 6.5 L41.5 41.5"), SLASH_BACK = P("M41.5 6.5 L6.5 41.5");
const CAMERA = R(4.5, 11, 27, 26, 5), LENS = P("M31.5 21 L43.5 14 V34 L31.5 27");
const MIC = R(17, 5, 14, 24, 7), STAND = P("M9 22 A15 15 0 0 0 39 22 M24 37 V43");
const THUMB = "M13 21.5 L20.5 6 C24.5 6 27 8.5 27 12.5 L27 19 L37.5 19 C41 19 43.6 21.8 43 25.3 L41 37.5 C40.5 40.2 38.3 42 35.5 42 L13 42";
const CUFF = "M13 21.5 L8.5 21.5 C6.3 21.5 4.5 23.3 4.5 25.5 L4.5 38 C4.5 40.2 6.3 42 8.5 42 L13 42 Z";
const FACE = part("head", C(24, 24, 18.5)) + part("eyes", dot(17.5, 19.5, 2.6), dot(30.5, 19.5, 2.6));
const STAR = (cx, cy, r, q) => { const a = round(cx, cy, r, 5), b = round(cx, cy, q, 5, 36); return `M${a.flatMap((p, i) => [p.join(" "), b[i].join(" ")]).join(" L")} Z`; };
const WAVY = (() => { const p = round(24, 24, 17, 8, 22.5); return `M${p[0].join(" ")} ${[...p.slice(1), p[0]].map((q) => `A8 8 0 0 1 ${q.join(" ")}`).join(" ")} Z`; })();

export default {
  "user-check": who("check", { verb: "pop", scale: 1.2, sfx: "success" }),
  "user-plus": who("plus", { verb: "spin", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add" }),
  "user-x": who("x", { verb: "ring", pivot: [36.8, 36.8], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny" }),
  "user-minus": who("minus", { verb: "slide", by: [2, 0], hold: 90, sfx: "remove" }, 8.4),
  "user-search": who("search", { verb: "slide", by: [2, 2], hold: 160, sfx: "look" }),
  "user-settings": who(GEAR, { verb: "spin", pivot: [36, 36], turns: 1, duration: 900, sfx: "cog" }),
  "user-clock": who("clock", { verb: "spin", part: "hands", pivot: [35, 35.4], style: "tick", step: 90, steps: 4, delay: 50 }),
  "user-lock": who(LOCK, { verb: "slide", part: "shackle", by: [0, -2.5], hold: 320, sfx: "latch" }),
  "user-star": who("star", { verb: "spin", pivot: [36.5, 36.8], turns: 1, duration: 700, sfx: "sparkle" }),
  "user-edit": who("edit", { verb: "ring", pivot: [41.6, 31], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write" }),
  "user-card": who(CARD, { verb: "slide", by: [1.5, 0], hold: 70, sfx: "card" }),
  "user-group": [
    part("left", P("M3.5 37.5 C3.5 33.8 5 31 8 29.8")), part("face2", C(8.5, 20, 4.2)), part("right", P("M44.5 37.5 C44.5 33.8 43 31 40 29.8")), part("face3", C(39.5, 20, 4.2)),
    part("front", P("M12.5 41 C12.5 33.5 17 28.5 24 28.5 S35.5 33.5 35.5 41")), part("face1", C(24, 14, 7)),
  ],
  "id-badge": [part("badge", P("M19 11.5 V7.5 A3 3 0 0 1 22 4.5 H26 A3 3 0 0 1 29 7.5 V11.5"), R(8, 11.5, 32, 32, 5), C(24, 22.5, 4.4), P("M15.5 36.5 C16.3 33.2 19.5 31.8 24 31.8 S31.7 33.2 32.5 36.5"))],

  "message-square": [part("bubble", P("M5.5 42.5 V11.5 A5 5 0 0 1 10.5 6.5 H37.5 A5 5 0 0 1 42.5 11.5 V30 A5 5 0 0 1 37.5 35 H13 Z"))],
  "chat-group": (() => {
    const front = P("M23 20.5 H39.5 A5 5 0 0 1 44.5 25.5 V33 A5 5 0 0 1 39.5 38 V44 L32 38 H23 A5 5 0 0 1 18 33 V25.5 A5 5 0 0 1 23 20.5 Z");
    return { draw: [part("back", cut(P("M3.5 34 V9.5 A5 5 0 0 1 8.5 4.5 H28.5 A5 5 0 0 1 33.5 9.5 V22.5 A5 5 0 0 1 28.5 27.5 H10 Z"), front)), part("front", front)], motion: [{ verb: "pop", part: "back", scale: 1.06, origin: "15% 100%" }, { verb: "pop", part: "front", scale: 1.06, origin: "85% 100%", delay: 320 }] };
  })(),
  "message-text": say("M15 17.5 H33 M15 26 H26", { verb: "slide", by: [2.5, 0], hold: 60, sfx: "write" }),
  "message-check": say("M16.5 22 L22 27.5 L32 16.5", { verb: "pop", scale: 1.2, sfx: "success" }),
  "message-plus": say("M24 14.5 V28.5 M17 21.5 H31", { verb: "spin", pivot: [24, 21.5], turns: 1, duration: 520, sfx: "add" }),
  "message-x": say("M18.5 16 L29.5 27 M29.5 16 L18.5 27", { verb: "ring", pivot: [24, 21.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny" }),
  "message-heart": say("M24 29.5 L16.9 22.4 A4.6 4.6 0 0 1 24 16.6 A4.6 4.6 0 0 1 31.1 22.4 Z", { verb: "pop", scale: 1.15, beats: 2, gap: 190, tone: "beat" }),

  "phone-call": [part("handset", LOW), part("w1", P("M28 14 C31.8 14.8 34.2 17.2 35 21")), part("w2", P("M28 5 C36.8 6 43 12.2 44 21"))],
  "phone-incoming": [part("handset", LOW), part("mark", P("M43 5.5 L29.5 19 M29.5 8.5 V19 H40"))],
  "phone-outgoing": [part("handset", LOW), part("mark", P("M29 19 L42.5 5.5 M32 5.5 H42.5 V16"))],
  "phone-off": [part("handset", P("M16 20.5 L21 16.5 L17 7 H10.5 C7.9 7 5.8 9.2 6 11.8 C6.5 17.6 8.3 23 10.9 27.6 M27.5 32 L31.5 27 L41 31 V37 C41 39.6 38.8 41.7 36.2 41.5 C30.5 40.9 25.4 39.3 20.8 36.6")), part("mark", SLASH_BACK)],

  "video-camera": [CAMERA, part("hood", LENS)],
  "video-off": { draw: [cut(part("body", CAMERA) + part("lens", LENS), SLASH, 7), part("mark", SLASH)], motion: [{ verb: "slide", part: "lens", by: [1.5, 0], hold: 80, material: "switch" }, { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 }] },
  microphone: [part("mic", MIC, STAND)],
  "mic-off": [cut(part("head", MIC) + part("stand", STAND), SLASH), part("mark", SLASH)],
  headphones: [part("phones", P("M5 32 V25 A19 19 0 0 1 43 25 V32"), R(5, 27, 9, 15, 4), R(34, 27, 9, 15, 4))],
  headset: [part("all", P("M5 28 V23.5 A19 19 0 0 1 43 23.5 V36 A7.5 7.5 0 0 1 35.5 43.5 H27"), R(5, 23, 9, 13, 4), R(34, 23, 9, 13, 4))],
  speaker: [part("box", R(9, 4.5, 30, 39, 5), dot(24, 13.5, 2.8), part("cone", C(24, 29, 7.5)))],
  megaphone: [part("mega", P("M10 16.5 H17 L34 7.5 V37.5 L17 28.5 H10 A6 6 0 0 1 10 16.5 Z"), part("trigger", P("M11 28.5 L13.8 41.5 H22.5 L20 30"))), part("w1", P("M41 17 C43.8 20.5 43.8 24.5 41 28"))],

  "thumbs-up": [part("all", P(CUFF), P(THUMB))],
  "thumbs-down": [part("all", P(flip(CUFF)), P(flip(THUMB)))],
  "hand-stop": [part("all", P("M13.5 25.8 V13 A3.5 3.5 0 0 1 20.5 13 V23 M20.5 22 V8 A3.5 3.5 0 0 1 27.5 8 V22 M27.5 22 V10 A3.5 3.5 0 0 1 34.5 10 V23"), P("M34.5 23 V16 A3.5 3.5 0 0 1 41.5 16 V30 A13.5 13.5 0 0 1 28 43.5 H26 C21.5 43.5 18.3 41.6 15.7 38 L6.6 28.6 A3.4 3.4 0 0 1 11.4 23.7 L13.5 25.8"))],
  handshake: [part("all", P("M5 12 V33 M5 30.5 H9 L19.5 40 C21.5 41.8 24.5 41.8 26.5 40 L38.5 30.5 H43 M43 12 V33"), P("M43 14 H36 L29.5 10.8 C27.5 9.8 25.5 10.2 24 11.7 L15.5 20 C17.5 25 22.5 25 26 21.5 L28 20 L38.5 30.5"), P("M5 14 H12 L17 11.5"))],
  "face-smile": [part("all", FACE, part("mouth", P("M15.5 28.5 C17.5 32.3 20.4 34 24 34 S30.5 32.3 32.5 28.5")))],
  "face-sad": [part("all", FACE, part("mouth", P("M16 34 C18 30.6 20.6 29 24 29 S30 30.6 32 34")))],

  "heart-rate": { draw: [part("heart", P("M24 42 L8 26.5 A10.4 10.4 0 0 1 22.7 11.8 L24 13.1 L25.3 11.8 A10.4 10.4 0 0 1 40 26.5 Z")), part("spike", P("M13.5 24 H18.5 L22 18.5 L26.5 30 L29.5 24 H34.5"))], motion: [{ verb: "pop", sfx: "heartbeat", part: "heart", scale: 1.08, beats: 2, gap: 140, tone: "none" }, { verb: "pop", part: "spike", scale: 1.08, beats: 2, gap: 140, tone: "none" }] },
  "baby-bottle": [part("all", part("teat", P("M17.5 15 C17.5 11 20.5 11.5 20.5 8 A3.5 3.5 0 0 1 27.5 8 C27.5 11.5 30.5 11 30.5 15")), part("bottle", P("M11 15 H37 M14 15 V38.5 A5 5 0 0 0 19 43.5 H29 A5 5 0 0 0 34 38.5 V15 M34 24 H27 M34 32.5 H27")))],
  wheelchair: { draw: [part("chair", dot(20, 7, 4), P("M20 16.5 V28 H32 L36.5 40 H41 M20 21 H30"), part("wheel", P("M13 22 A11.5 11.5 0 1 0 29.5 36")))], motion: [{ verb: "slide", sfx: "skate", part: "chair", by: [2.5, 0], hold: 420, material: "none" }] },

  dog: [part("head", P("M15.5 9.5 H32.5 M13 26 V30.5 C13 37.5 17.8 42 24 42 S35 37.5 35 30.5 V26"), P("M15.5 9.5 C9.5 6 4 9.5 4.5 17 C4.8 23 6.5 27.5 9 28 C11.8 28.4 12.6 23.5 12.6 18.5"), P("M32.5 9.5 C38.5 6 44 9.5 43.5 17 C43.2 23 41.5 27.5 39 28 C36.2 28.4 35.4 23.5 35.4 18.5"), dot(19.5, 22), dot(28.5, 22), dot(24, 31.5, 3.2))],
  cat: [part("head", P("M8.5 7 L17.5 12.5 C21 11.4 27 11.4 30.5 12.5 L39.5 7 V26 C39.5 35.5 33 41.5 24 41.5 S8.5 35.5 8.5 26 Z"), dot(17.5, 22), dot(30.5, 22), dot(24, 30, 3), P("M3.5 28.5 L14 30.5 M44.5 28.5 L34 30.5"))],
  "paw-print": [part("toe1", dot(8, 22, 4)), part("toe2", dot(17, 10, 4.4)), part("toe3", dot(31, 10, 4.4)), part("toe4", dot(40, 22, 4)), part("pad", P("M24 22 C18 22 11.5 30 11.5 36 C11.5 40 14 42.5 17.5 42.5 C20 42.5 21.5 41.3 24 41.3 S28 42.5 30.5 42.5 C34 42.5 36.5 40 36.5 36 C36.5 30 30 22 24 22 Z"))],
  "puzzle-piece": { draw: [part("pieceL", P("M9.5 14 H15.5 A5.2 5.2 0 1 1 24.5 14 H30.5 A3.5 3.5 0 0 1 34 17.5 V23.5 A5.2 5.2 0 1 1 34 32.5 V38.5 A3.5 3.5 0 0 1 30.5 42 H24.5 A5.2 5.2 0 1 0 15.5 42 H9.5 A3.5 3.5 0 0 1 6 38.5 V32.5 A5.2 5.2 0 1 0 6 23.5 V17.5 A3.5 3.5 0 0 1 9.5 14 Z"))], motion: [{ verb: "slide", part: "pieceL", by: [3, -3], material: "switch", hold: 380 }] },

  "badge-check": [part("face1", P(WAVY), part("mark", P("M16.5 24.5 L22 30 L32 19")))],
  medal: [part("medal", P("M18 21 L9.5 5 H19 L24 14 L29 5 H38.5 L30 21"), part("disc", C(24, 31.5, 12), P("M21.2 29 L25 26.8 V36.5")))],
  trophy: { draw: [part("cup", P("M14 5.5 H34 V18 A10 10 0 0 1 14 18 Z M14 10 H5.5 V12.5 A8.5 8.5 0 0 0 14 21 M34 10 H42.5 V12.5 A8.5 8.5 0 0 1 34 21 M24 28 V42.5 M14.5 42.5 H33.5"))], motion: [{ verb: "ring", part: "cup", pivot: [24, 42.5], amp: 7, cycles: 2, tone: "none", sfx: "sparkle" }] },
  star: [part("star", P(STAR(24, 25.5, 20.5, 9.2)))],
  "cursor-hand": [part("hand", P("M13 25.8 V8 A3.5 3.5 0 0 1 20 8 V22 M20 20.5 A3.5 3.5 0 0 1 27 20.5 V24 M27 21.5 A3.5 3.5 0 0 1 34 21.5 V25"), P("M34 24 A3.5 3.5 0 0 1 41 24 V30.5 A13 13 0 0 1 28 43.5 H25.5 C21 43.5 18 41.8 15.5 38 L6.2 28.4 A3.4 3.4 0 0 1 11 23.7 L13 25.8"))],
};
