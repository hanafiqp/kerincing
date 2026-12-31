// Bodies: what a thing is made of and how big it is, so the same motion does not
// make the same sound on every icon. A wooden door, a fridge and a laptop all use the
// `open` verb; the body turns its swish and slam into wood, metal or plastic.
//
// An icon says it with two fields:  body: "wood", size: 1.4
// (size 1 is something you hold in one hand; 0.4 a coin, 3 a car). Left out, the
// icon's group decides. The icon's name adds a small fixed shift in pitch, overtones
// and tempo, so two wooden things are related but never identical.

// f: ring pitch at size 1. modes: [ratio, level, seconds] of the ringing overtones.
// tap: [filter Hz, q, seconds, level] of the contact noise. rub: [Hz, q, level] when it slides or swings.
// grain: [low Hz, high Hz, seconds, count, level] when it is handled (rustles).
export const BODIES = {
  wood: { f: 215, modes: [[1, 0.62, 0.13], [2.42, 0.3, 0.07], [3.9, 0.14, 0.04], [5.7, 0.06, 0.025]], tap: [1500, 0.8, 0.02, 0.3], rub: [620, 0.8, 0.1], grain: [900, 2200, 0.03, 6, 0.14] },
  metal: { f: 390, modes: [[1, 0.26, 0.3], [2.76, 0.18, 0.24], [4.07, 0.1, 0.17], [5.4, 0.07, 0.12]], tap: [3600, 0.9, 0.012, 0.26], rub: [1700, 2.2, 0.06], grain: [2600, 5200, 0.02, 6, 0.1] },
  glass: { f: 1250, modes: [[1, 0.22, 0.42], [2.32, 0.12, 0.3], [4.25, 0.06, 0.18]], tap: [5200, 1.2, 0.008, 0.16], rub: [2600, 3, 0.035], grain: [3800, 6500, 0.012, 6, 0.08] },
  ceramic: { f: 720, modes: [[1, 0.28, 0.14], [2.15, 0.18, 0.1], [3.6, 0.1, 0.06]], tap: [3000, 1, 0.012, 0.24], rub: [1500, 1.4, 0.06], grain: [2000, 4200, 0.02, 5, 0.12] },
  plastic: { f: 330, modes: [[1, 0.3, 0.05], [1.9, 0.2, 0.035], [3.1, 0.1, 0.02]], tap: [2500, 1.1, 0.014, 0.32], rub: [1100, 0.9, 0.06], grain: [2800, 5600, 0.014, 11, 0.15] },
  rubber: { f: 150, modes: [[1, 0.6, 0.12], [1.55, 0.2, 0.07]], tap: [650, 0.7, 0.035, 0.24], rub: [480, 1, 0.09], grain: [500, 1100, 0.04, 5, 0.14], bend: 1.35 },
  paper: { f: 260, modes: [[1, 0.1, 0.03]], tap: [2100, 0.6, 0.035, 0.26], rub: [3000, 0.6, 0.07], grain: [2300, 5000, 0.032, 9, 0.17] },
  cloth: { f: 95, modes: [[1, 0.34, 0.09]], tap: [420, 0.5, 0.06, 0.34], rub: [850, 0.5, 0.1], grain: [600, 1700, 0.075, 6, 0.17] },
  leather: { f: 130, modes: [[1, 0.38, 0.07], [2.2, 0.12, 0.04]], tap: [900, 0.7, 0.035, 0.32], rub: [700, 1.8, 0.09], grain: [500, 1300, 0.045, 6, 0.17] },
  stone: { f: 170, modes: [[1, 0.6, 0.06], [2.9, 0.26, 0.035], [5.1, 0.12, 0.02]], tap: [2300, 0.7, 0.025, 0.38], rub: [420, 0.6, 0.17], grain: [700, 2400, 0.03, 7, 0.17] },
  plant: { f: 240, modes: [[1, 0.12, 0.03]], tap: [1500, 0.6, 0.03, 0.2], rub: [3400, 0.5, 0.055], grain: [3000, 7000, 0.045, 13, 0.1] },
  food: { f: 180, modes: [[1, 0.3, 0.05], [1.7, 0.1, 0.03]], tap: [1100, 0.7, 0.03, 0.3], rub: [900, 0.7, 0.07], grain: [1400, 3400, 0.025, 8, 0.16] },
  water: { f: 520, modes: [[1, 0.24, 0.07], [1.6, 0.12, 0.05]], tap: [1100, 1, 0.05, 0.15], rub: [800, 1, 0.1], grain: [700, 1900, 0.04, 8, 0.12], bend: 1.7 },
  creature: { f: 115, modes: [[1, 0.36, 0.09]], tap: [500, 0.6, 0.05, 0.22], rub: [900, 0.5, 0.06], grain: [900, 2300, 0.05, 6, 0.1] },
  ui: { f: 740, modes: [[1, 0.24, 0.07], [2, 0.08, 0.05]], tap: [4200, 1.5, 0.006, 0.12], rub: [1500, 1.2, 0.15], grain: [2600, 4600, 0.01, 6, 0.08], bend: 1.12 },
};

// Used when an icon does not say: [body, size].
export const GROUPS = {
  Airport: ["plastic", 1.4], Animals: ["creature", 1], "Arrows & navigation": ["ui", 1], Beauty: ["glass", 0.6], Buildings: ["stone", 2.6],
  Business: ["leather", 1], Celebration: ["paper", 0.8], Cleaning: ["plastic", 1], Clothing: ["cloth", 1], Communication: ["ui", 0.9],
  Concierge: ["metal", 0.9], Devices: ["plastic", 0.8], Drinks: ["glass", 0.9], "Editing & text": ["ui", 0.8], Education: ["wood", 0.7],
  "Energy & eco": ["metal", 1.4], Entertainment: ["plastic", 1], "Family & baby": ["rubber", 0.7], "Files & documents": ["paper", 1], Finance: ["metal", 0.6],
  Food: ["food", 1], "Food & drink": ["ceramic", 0.9], "Front desk": ["metal", 0.8], "Fruits & vegetables": ["plant", 1], "Games & toys": ["wood", 0.5],
  Garden: ["plant", 1.2], Health: ["plastic", 0.8], Holidays: ["glass", 0.7], "Home & furniture": ["wood", 1.8], "Hotel room": ["wood", 1.2],
  Housekeeping: ["plastic", 1.1], Indonesia: ["wood", 1.1], Interface: ["ui", 1], Kitchen: ["metal", 0.9], Leisure: ["rubber", 1],
  "Maps & places": ["paper", 1.1], "Media controls": ["ui", 1.1], Music: ["wood", 0.9], "Office & tech": ["plastic", 0.9], Outdoors: ["cloth", 1.6],
  Payments: ["plastic", 0.5], "Pets & farm": ["creature", 1.6], Reactions: ["ui", 0.8], "Restaurant & bar": ["ceramic", 0.8], Room: ["wood", 1.6],
  "Science & space": ["glass", 1], Security: ["metal", 1], Shopping: ["paper", 1.2], "Signs & safety": ["metal", 1.2], "Smart home": ["ui", 1.2],
  "Spa & wellness": ["stone", 0.7], Sports: ["rubber", 1.1], "Status & controls": ["ui", 1], Time: ["metal", 0.5], Tools: ["metal", 1.1],
  Transport: ["metal", 2.6], Travel: ["leather", 1.2], "Travel 2": ["leather", 1.2], Vehicles: ["metal", 3], "Weather & nature": ["plant", 1.6],
  "Signs on a circle": ["ui", 1], "Signs on a square": ["ui", 1], "Things on a circle": ["ui", 1], "Things on a square": ["ui", 1], Currencies: ["metal", 0.5], "Numbers & rings": ["ui", 0.6],
  "Hexagon & road signs": ["metal", 1], "Round messages": ["ui", 0.9], "Dashed signs": ["ui", 0.8], "Arrow ways": ["ui", 0.8], "Arrows & boxes": ["ui", 0.8], "Page layouts": ["ui", 1], "Borders & spacing": ["ui", 0.7],
  "Align & justify": ["ui", 0.7], "Small letters": ["ui", 0.6], Punctuation: ["ui", 0.4], "Greek & logic": ["ui", 0.6], "Keyboard keys": ["plastic", 0.2], "Calendar days": ["paper", 0.3], "Days & months": ["paper", 0.3], "Half hours": ["metal", 0.6],
  Trips: ["leather", 0.8], Sights: ["stone", 5], Street: ["metal", 2], "Kitchen things": ["metal", 0.8], "Home things": ["wood", 1.6], "More food": ["food", 0.4], "Fruit basket": ["plant", 0.2], "More animals": ["creature", 0.6],
  "Gear & gadgets": ["plastic", 0.4], "Lab & physics": ["glass", 0.4], "Desk & paper": ["paper", 0.3], "Wear & sew": ["cloth", 0.2],
  "User roles": ["creature", 0.9], "Folder types": ["paper", 1], "File types & states": ["paper", 0.6], "Mail actions": ["paper", 0.6], "Message actions": ["ui", 0.9], Reminders: ["metal", 0.6], "Plans on the calendar": ["paper", 0.8],
  "Places on the map": ["ui", 1], "World & web": ["ui", 1.2], "Home actions": ["wood", 2.4], "Cloud actions": ["ui", 1.4], "Cart & bag": ["metal", 1], "Locks & keys": ["metal", 0.7], "Card & cash": ["plastic", 0.4],
  "Tickets & parcels": ["paper", 0.8], "Flights & bags": ["leather", 1.4], Rides: ["metal", 3], Stays: ["wood", 2.6], "Photo & film actions": ["plastic", 0.7], "Sound actions": ["plastic", 0.6], Screens: ["plastic", 1.2],
  Hardware: ["plastic", 1], "Clocks & alarms": ["metal", 0.5], "Goals & flags": ["cloth", 0.6], "Reading & notes": ["paper", 0.7], "Lists & layers": ["ui", 0.8], "Find & link": ["ui", 0.7], "Calls & robots": ["plastic", 0.7],
  "Work & school": ["leather", 1], "Everyday actions": ["plastic", 0.8],
  "Everyday things": ["plastic", 0.7], "Plans & scans": ["ui", 0.7], "Snacks & sweets": ["food", 0.3], "Jewelry & extras": ["cloth", 0.2], "Outdoors & workshop": ["wood", 1], "Play & wonders": ["wood", 0.5],
  "Weather 2": ["water", 1.4], Wellness: ["stone", 0.8], "Beach & sea": ["water", 1.2],
};

// A fixed row of numbers between 0 and 1 from a name: the same icon always gets the same character.
function seeded(name) {
  let h = 2166136261;
  for (const c of name) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0;
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  };
}

// What an icon sounds like as an object.
export function objectOf(icon = {}) {
  const [gBody, gSize] = GROUPS[icon.group] ?? ["plastic", 1];
  const name = icon.simple ?? icon.name ?? "", // a simple icon sounds like the icon it goes with
    next = seeded(name);
  const body = BODIES[icon.body] ? icon.body : gBody;
  // Naming a body without a size means a hand-sized thing, not the group's size.
  const size = Math.max(0.2, Math.min(5, icon.size ?? (icon.body ? 1 : gSize)));
  return {
    name, body, size, mat: BODIES[body],
    pitch: (0.86 + 0.28 * next()) * size ** -0.5, // big things ring low
    ring: size ** 0.45 * (0.85 + 0.3 * next()), // and long
    bend: [next(), next(), next(), next()].map((r) => 0.93 + 0.14 * r), // its own overtones
    tune: 0.9 + 0.2 * next(), // shift for named sounds (sfx)
    tempo: 0.88 + 0.24 * next(),
    seed: () => seeded(name),
  };
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const jitter = (n) => 1 + (Math.random() * 2 - 1) * n; // no two plays are quite the same

// The object's own noises, on one sound output. Each one also leaves a cue: when the thing
// touches, and where it moves from and to (x: -1 left .. 1 right). Named sounds (sfx) land on
// the cues, and everything is heard from where the cue says.
export function objectSounds(s, o, cues = []) {
  const { mat } = o;
  const strike = (t, { gain = 1, pitch = 1, ring = 1, x = 0 } = {}) => {
    const f = mat.f * o.pitch * pitch;
    mat.modes.forEach(([r, g, d], i) => {
      const hz = f * (i ? r * o.bend[i % 4] : 1) * jitter(0.006);
      if (hz < 9000) s.tone(t, hz, Math.max(0.015, d * o.ring * ring), { to: mat.bend ? hz * mat.bend : hz * 0.96, gain: g * gain, attack: 0.0015, pan: x });
    });
    const [tf, q, d, g] = mat.tap;
    s.noise(t, 0.009, { filter: "highpass", f: 6500, gain: g * gain * 0.45, attack: 0.0008, pan: x }); // the very edge of the touch
    s.noise(t, d * clamp(o.size, 0.6, 1.6), { f: clamp(tf * o.pitch ** 0.5 * pitch ** 0.3, 120, 9000), q, gain: g * gain, attack: 0.001, pan: x });
  };
  const api = {
    cue: (c) => cues.push(c),
    // Something lands, shuts or is hit: the full body.
    hit(t, { gain = 1, x = 0 } = {}) {
      cues.push({ hit: true, t, x, gain });
      strike(t, { gain, x });
      // Weight: big things push air when they land.
      // Not below 75 Hz: laptop and phone speakers cannot play that, they only rattle.
      if (o.size > 1.2) { const w = 150 / o.size ** 0.3, g = 0.13 * gain * Math.min(2, o.size); s.tone(t, w, 0.14 + 0.04 * o.size, { to: 78, gain: g, attack: 0.003, pan: x * 0.5 }); s.tone(t, w * 2.1, 0.09, { to: 170, gain: g * 0.45, attack: 0.002, pan: x * 0.5 }); }
    },
    // A small part of it clicks (a latch, a button, a key): higher and shorter.
    tap(t, { gain = 1, pitch = 1, x = 0 } = {}) {
      cues.push({ hit: true, t, x, gain: gain * 0.5 });
      strike(t, { gain: 0.42 * gain, pitch: 2.1 * pitch, ring: 0.45, x });
    },
    // It swings or slides from x0 to x1: heard along the way.
    rub(t, dur, { gain = 1, x0 = 0, x1 = x0, rise = 1.7 } = {}) {
      cues.push({ t, dur, x0, x1 });
      const [f, q, g] = mat.rub, hz = clamp(f * o.pitch ** 0.6, 90, 7000);
      // Two narrow bands gliding together: moving air or a dragged edge has a pitch, static has none.
      const n = Math.max(q, 2.4);
      s.noise(t, dur, { f: hz, f2: hz * rise, q: n, gain: g * gain * 1.9, attack: dur * 0.4, pan: x0, panTo: x1 });
      s.noise(t, dur * 0.9, { f: hz * 2.7, f2: hz * 2.7 * rise ** 0.7, q: n, gain: g * gain * 0.6, attack: dur * 0.45, pan: x0, panTo: x1 });
    },
    // It is handled: paper crackles, cloth brushes, leaves whisper. A few folds, each ringing at a
    // pitch of its own, over a soft brush and the low flap of the sheet: hiss alone sounds like static.
    rustle(t, dur = 0.22, { gain = 1, x0 = -0.3, x1 = 0.3 } = {}) {
      cues.push({ t, dur, x0, x1 });
      const [lo, hi, d, n, g] = mat.grain, own = seeded(o.name + "folds"), folds = [0.12, 0.42, 0.8].map((k) => lo + (hi - lo) * clamp(k + (own() - 0.5) * 0.3, 0, 1));
      const soft = o.body === "cloth" || o.body === "leather" || o.body === "creature", q = soft ? 1.3 : 3.2, few = Math.ceil(n * 0.7);
      s.noise(t, dur * 1.1, { f: folds[0] * 0.8, f2: folds[1], q: 0.9, gain: g * gain * 0.4, attack: dur * 0.35, pan: x0, panTo: x1 });
      s.tone(t + dur * 0.12, mat.f * o.pitch * 0.9, 0.09, { to: mat.f * o.pitch * 0.62, gain: 0.13 * gain, attack: 0.012, pan: x0 * 0.5 });
      for (let i = 0; i < few; i++) {
        const k = (i + Math.random() * 0.8) / few, f = folds[i % 3] * jitter(0.12), at = t + k * dur, pan = clamp(x0 + (x1 - x0) * k + (Math.random() - 0.5) * 0.5, -1, 1), loud = g * gain * (0.55 + 0.45 * Math.sin(Math.PI * k)) * jitter(0.35);
        s.noise(at, d * 1.5 * jitter(0.4), { f, f2: f * (i % 2 ? 1.25 : 0.8), q, gain: loud * Math.sqrt(q) * 1.15, attack: d * 0.3, pan });
        if (!soft) s.tone(at, f * 0.62, d * 0.9, { to: f * 0.5, gain: loud * 0.22, attack: 0.002, pan });
      }
    },
    // A struck note at a set pitch, with the overtones of the material.
    chime(t, f, { gain = 1, x = 0 } = {}) {
      cues.push({ hit: true, t, x, gain });
      const set = CHIMES[o.body] ?? CHIMES.metal;
      set.forEach(([r, g, d, detune = 0], i) => f * r < 14000 && s.tone(t, f * r * (i > 1 ? o.bend[i % 4] ** 0.5 : 1), d, { gain: g * gain, attack: 0.002, detune, pan: clamp(x * (1 + i * 0.25), -1, 1) }));
      s.noise(t, 0.008, { filter: "highpass", f: 5200, gain: 0.1 * gain, attack: 0.001, pan: x });
    },
  };
  return api;
}

const CHIMES = {
  metal: [[1, 0.28, 1.5], [1, 0.1, 1.2, 7], [2.76, 0.1, 0.9], [5.4, 0.04, 0.4]],
  glass: [[1, 0.26, 1.1], [1.004, 0.1, 0.9, 5], [2.32, 0.11, 0.6], [4.25, 0.06, 0.3], [6.6, 0.025, 0.14]],
  ceramic: [[1, 0.3, 0.4], [2.15, 0.16, 0.24], [3.6, 0.08, 0.12]],
  wood: [[1, 0.42, 0.24], [2.42, 0.2, 0.11], [3.9, 0.1, 0.05]],
  ui: [[1, 0.26, 0.7], [2, 0.08, 0.45], [3, 0.03, 0.25]],
};

// ---------- where a named sound is heard ----------

// Vehicles go by: from one side to the other, louder and higher as they come, lower as they leave.
const PASSING = new Set(["engine", "train", "jet", "siren", "horn", "ship-horn", "bike-bell", "tram-bell", "rotor", "skate"]);
// Made of many small things: spread around the listener.
const AROUND = { rain: 0.9, cheer: 0.9, sparkle: 0.7, wind: 0.5, fire: 0.45, ice: 0.4, bubble: 0.35, water: 0.35, sizzle: 0.3, thunder: 0.3, typing: 0.35 };
// Shift the pitch by whole musical steps, so tunes stay tunes.
const TUNES = new Set(["music", "boot", "success", "strum", "coin", "brass", "reed", "flute", "bow"]);
const STEPS = [-5, -3, 0, 2, 4, 7].map((n) => 2 ** (n / 12));

// Wraps a sound output so a preset plays with this object's character, along its motion.
// length: how long the preset itself sounds, so a passing car crosses over while it is heard.
// exact: a sign or an answer, played the same on every icon.
// way: the side the whole icon moves to (wayOf below). Everything leans to that side, also a sound with a place of its own.
export function placed(s, name, o, cues, t0, length, exact = false, way = 0) {
  const next = o.seed();
  const tune = exact ? 1 : TUNES.has(name) ? STEPS[Math.floor(next() * STEPS.length)] : o.tune * (o.size ** -0.12);
  const passing = PASSING.has(name), spread = AROUND[name] ?? 0;
  const len = Math.max(0.3, length);
  const moves = cues.filter((c) => c.dur), hits = cues.filter((c) => c.hit);
  const from = way ? -Math.sign(way) : moves[0] && moves[0].x1 < moves[0].x0 ? 1 : -1; // where it comes from
  const aside = way || moves.some((c) => c.x1 !== c.x0);
  const along = (sec) => clamp((sec - t0) / len, 0, 1);
  const x = (sec) => {
    if (passing) return aside ? from * (0.35 - 1.2 * along(sec)) : 0.85 * (2 * along(sec) - 1); // heard longest where it goes; one that only goes up or down just crosses
    const m = moves.find((c) => sec >= c.t && sec <= c.t + c.dur);
    if (m) { const k = (sec - m.t) / m.dur; return m.x0 + (m.x1 - m.x0) * (m.out ? 1 - (1 - k) ** 3 : k); } // it leaves fast, like the part does
    const past = cues.filter((c) => c.t <= sec).pop();
    return past ? past.x1 ?? past.x : 0;
  };
  const near = (sec) => (passing ? 0.4 + 0.75 * Math.sin(Math.PI * (0.08 + 0.84 * along(sec) ** 1.4)) : 1);
  const doppler = (sec) => (passing ? 1.055 - 0.11 * along(sec) ** 1.5 : 1);
  // Its own tempo, counted from the last landing, so a sound meant for a landing falls right on it.
  const lands = hits.map((h) => h.t + t0);
  const when = (sec) => { const from0 = lands.filter((h) => h <= sec + 1e-4).pop() ?? t0; return from0 + (sec - from0) * (passing || exact ? 1 : o.tempo); };
  const place = (sec, d) => {
    const w = spread ? (Math.random() * 2 - 1) * spread : 0;
    const m = d < 0.07 && moves.find((c) => c.out && sec >= c.t - 0.001 && sec <= c.t + c.dur); // a touch is too short to travel: it is where the part goes
    if (m) return { pan: m.x1, panTo: m.x1 };
    // A sound is loudest as it starts: a passing one starts nearly in front, or it would be heard where it came from.
    return { pan: clamp(x(passing ? sec + d * 0.2 : sec) + w, -1, 1), panTo: clamp(x(sec + d) + w * 0.6, -1, 1) };
  };
  // A preset that says where a sound is (pan) keeps it there, unless it also says where it goes (panTo).
  const spot = (sec, d, p) => { const q = { ...place(sec, d), ...(p.pan != null && { panTo: p.pan }), ...p }; return passing ? q : { ...q, pan: toward(q.pan, way), panTo: toward(q.panTo, way) }; };
  return {
    hits,
    tone: (sec, f, d, p = {}) => s.tone(when(sec), f * tune * doppler(sec), d, { ...spot(sec, d, p), to: p.to && p.to * tune * doppler(sec + d), gain: (p.gain ?? 0.4) * near(sec) }),
    voiced: (sec, d, p = {}) => { // one long sound: the passing (near, doppler) is drawn into its own curves
      const many = (v) => (Array.isArray(v) ? v : [v, v]), at = (v, k) => { const l = many(v), i = k * (l.length - 1), a = Math.min(l.length - 2, Math.floor(i)); return l[a] + (l[a + 1] - l[a]) * (i - a); };
      const steps = passing ? 8 : 0, spreadOut = (v, f) => (steps ? Array.from({ length: steps + 1 }, (_, i) => at(v, i / steps) * f(sec + (d * i) / steps)) : many(v).map((q) => q * f(sec)));
      s.voiced(when(sec), d, { ...spot(sec, d, p), f: spreadOut(p.f ?? 200, (q) => tune * doppler(q)), env: spreadOut(p.env ?? [0, 1, 0.9, 0], near) });
    },
    noise: (sec, d, p = {}) => s.noise(when(sec), d, { ...spot(sec, d, p), f: (p.f ?? 1000) * tune * doppler(sec), f2: p.f2 && p.f2 * tune * doppler(sec + d), gain: (p.gain ?? 0.3) * near(sec) }),
  };
}

// Moves a place (pan) toward the side the whole icon goes to.
export const toward = (v, way) => v * (1 - Math.abs(way) * 0.75) + way * 0.75;
// The side an icon moves to, -0.8 (left) .. 0.8 (right). What counts is the direction, not how far: a sign moves
// only a few units, and still goes clearly to one side. Parts that move apart, or up and down, give 0.
export const SIDE = 0.8;
export function wayOf(motion = []) {
  let dx = 0, far = 0;
  for (const { verb, by } of motion) if (verb === "slide" && by) { dx += by[0]; far += Math.hypot(...by); }
  return far ? (SIDE * dx) / far : 0;
}

// ---------- how long an icon may take ----------

// An icon answers a press, so it is quick: signs on a screen in 1 s, things in 1.6 s.
// A longer motion waits less and moves a little faster (runMotion in verbs.js). An icon can ask for its own time with `time` (ms).
const SIGNS = new Set(["Align & arrange", "Align & justify", "Arrow ways", "Arrows & boxes", "Arrows & navigation", "Borders & spacing", "Dashed signs", "Greek & logic", "Page layouts", "Punctuation", "Round messages", "Signs on a circle", "Signs on a square", "Small letters", "Browser & web", "Charts", "Chevrons & corners", "Code & git", "Cursors & actions", "Form controls", "Interface", "Layout", "Letters", "Math", "Tables", "Text & lists", "Text format"]);
export const isSign = (group = "") => group.startsWith("Basic") || SIGNS.has(group);
export const timeFor = (icon) => icon?.time ?? (isSign(icon?.group) ? 1000 : 1600);
