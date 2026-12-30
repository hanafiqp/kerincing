// The sound scheme: which icon sounds like what, and why.
//
//   1. Same meaning, same sound; another meaning, another sound. Plus sounds the same bare, on a square
//      and on a circle. Backspace never sounds like braces.
//   2. An animal is heard only where the animal is (CREATURES). A sign sounds like a sign.
//   3. An icon is quick: signs about 1 s, things 1.6 s (timeFor in studio/bodies.js). Sounds are never squeezed.
//
// The generator (tools/family/make.mjs) applies this table; scheme.test.mjs checks the written icons.

const say = (sound, names) => Object.fromEntries(names.trim().split(/\s+/).map((n) => [n, sound]));

// Icons by name: the sound of the step that tells the story. The other steps are silent.
export const SOUNDS = {
  // Basics
  ...say("erase", "backspace"), ...say("key", "pilcrow"), ...say("pair", "braces brackets parentheses percent"),
  ...say("same", "equal"), ...say("clash", "not-equal"), ...say("split", "divide"), ...say("updown", "plus-minus"), ...say("near", "approximate tilde arrow-wave"),
  ...say("grow", "greater-than arrows-out chevrons-left-right"), ...say("shrink", "less-than arrows-in chevrons-down-up chevrons-right-left"),
  ...say("count", "sigma sort-ascending"), ...say("rows", "sliders sort-descending"), ...say("dots", "more-vertical shapes"),
  ...say("loop", "infinity pi rotate-left rotate-right circle-dashed flower-shape"), ...say("stamp", "copyright registered"),
  ...say("coin", "bitcoin-sign cent-sign dollar-sign euro-sign pound-sign rupiah-sign yen-sign"), ...say("latch", "ampersand arrows-merge"),
  ...say("swipe", "slash"), ...say("charge", "power battery-charging"), ...say("stepup", "superscript caret-up chevrons-up"), ...say("stepdown", "subscript square-root caret-down chevrons-down"),
  ...say("step", "caret-left caret-right club spade"), ...say("ping", "bulb"), ...say("signal", "bluetooth"), ...say("zap", "zap"), ...say("clasp", "briefcase"),
  // Shapes: a tap on every corner, or one round note
  ...say("corners", "square rhombus triangle hexagon pentagon octagon trapezoid parallelogram rectangle rectangle-vertical square-dashed cross-shape cone pyramid-shape cube badge"),
  ...say("round", "circle omega image squircle oval capsule cylinder semicircle quarter-circle circle-half ring-shape crescent"),
  // Arrows: up rises, down falls, left and right are heard on that side
  ...say("rise", "arrow-up-left arrow-up-from-line arrow-up-from-dot corner-left-up corner-right-up u-turn-up"),
  ...say("fall", "arrow-down-right arrow-down-from-line arrow-down-to-dot corner-left-down corner-right-down u-turn-down teardrop"),
  ...say("glide", "arrow-left-from-line arrow-right-from-line arrow-left-to-line arrow-right-to-line corner-down-left corner-up-right u-turn-left u-turn-right chevron-first chevron-last"),
  ...say("look", "move-diagonal move-diagonal-2 move-horizontal move-vertical"),
  // The same signs drawn by hand, without a button around them
  ...say("rise", "arrow-up arrow-up-right"), ...say("fall", "arrow-down arrow-down-left"), ...say("glide", "arrow-left arrow-right"), ...say("stepup", "chevron-up"), ...say("stepdown", "chevron-down bookmark"), ...say("step", "chevron-left chevron-right chevrons-left chevrons-right"),
  ...say("drop", "download"), ...say("sent", "upload"), ...say("grow", "maximize"), ...say("shrink", "minimize"), ...say("pause", "pause"), ...say("pair", "quote"), ...say("ping", "record"), ...say("loop", "refresh"), ...say("look", "search"), ...say("updown", "sort"), ...say("sparkle", "star"), ...say("halt", "stop"), ...say("signal", "wifi"),
  // How full: one note for every bar
  ...say("level", "battery-medium battery-high battery-full signal-low signal-medium signal-high signal-full"), ...say("alert", "battery-warning battery-low"),

  // Other groups: sounds that were borrowed from an animal that is not there
  ...say("brass", "crown medal-podium person-podium trophy-star face-party"),
  ...say("zap", "car-battery defibrillator high-voltage"), ...say("hum", "battery-cell light-tube magnet-field power-line"), ...say("sizzle", "tv-retro"),
  ...say("wind", "cave cloud-moon ghost"), ...say("fire", "jack-o-lantern"), ...say("sparkle", "moon-full witch-hat cloud-sun"), ...say("round", "moon-new border-radius"), ...say("touch", "tombstone"),
  ...say("deny", "face-angry"), ...say("bubble", "face-sick"), ...say("swoosh", "face-cowboy steering-wheel"), ...say("success", "face-smile tic-tac-toe"), ...say("step", "face-nerd grid-3x2"), ...say("shrink", "face-annoyed text-lowercase"),
  ...say("loop", "face-dizzy file-gif lollipop chart-sunburst"), ...say("typing", "file-php"), ...say("grow", "sunrise progress-75"), ...say("ping", "ear alpha"), ...say("signal", "hearing-aid"), ...say("count", "family"), ...say("rise", "hand-point-up"),
  ...say("rustle", "nurse-cap"), ...say("dots", "vector-embedding"), ...say("same", "zodiac-gemini"), ...say("stepdown", "footnote"), ...say("updown", "gender-intersex"), ...say("latch", "periodic-element"),
  ...say("squish", "bacteria cheese-wheel"), ...say("pop", "lips olive"), ...say("boing", "person-stretching"), ...say("cog", "screw telescope"),
};
// Steps where a second sound belongs to the story: a list, one for each step.
export const STEPS = { "check-double": ["step", "success"] };

// Things that have a fuller sound of their own when they are drawn big, without a button around them.
export const THINGS = new Set("bell camera heart home key terminal user".split(" "));

// Sounds that are an animal's own voice, and the only icons that may use them besides those named here.
export const CREATURES = {
  meow: "cat pet-carrier", woof: "dog fox paw-print", howl: "wolf", roar: "lion tiger dragon zodiac-leo", growl: "bear", moo: "cow barn zodiac-taurus", baa: "sheep zodiac-capricorn", bleat: "goat zodiac-aries",
  oink: "pig", neigh: "horse rocking-horse chess-knight", quack: "duck", cluck: "chicken turkey", croak: "frog", trumpet: "elephant", hoot: "owl cuckoo-clock",
  chirp: "bird bird-cage bird-house cricket-insect statue", buzz: "bee beehive bug bug-off ladybug",
};

// What the signs of an interface may use: the sounds made for signs, and a few things that everybody knows by ear.
export const FOR_SIGNS = new Set("none touch key erase pair same clash split updown near grow shrink count rows dots loop rise fall glide step stepup stepdown corners round stamp swipe play pause halt ping look write signal level cog latch vibrate zap charge clasp off add remove deny success alert query sent drop typing coin sparkle shutter phone-ring bike-bell heartbeat rustle clink music pop rattle crunch bubble motor".split(" "));

const basic = (icon) => icon.group.startsWith("Basic");
// Gives a made icon its sounds. Returns the motion.
export const scored = (icon) => {
  const motion = heard(icon);
  // A money sign is no falling coin: it rings at once.
  return basic(icon) ? motion.map((m) => (m.sfx === "coin" ? { ...m, sfxAt: 0 } : m)) : motion;
};
function heard(icon) {
  const { name, motion } = icon, list = STEPS[name], one = SOUNDS[name];
  if (list) return motion.map((m, i) => ({ ...m, sfx: list[i] }));
  if (one) {
    // It belongs to the step that sounded so far; the first one if they all did.
    const loud = Math.max(0, motion.findIndex((m) => m.sfx !== "none" && !(m.tone === "none" && !m.sfx)));
    return motion.map((m, i) => ({ ...m, sfx: i === loud ? one : "none" }));
  }
  // A thing with a mark on it: the mark tells the news, the thing is only touched. A button is silent under its sign.
  if (basic(icon) && motion.some((m) => m.part === "mark" || icon.parts[m.part] === "mark")) {
    const under = motion.filter((m) => m.part !== "mark" && icon.parts[m.part] !== "mark");
    const first = under.find((m) => m.sfx !== "none"), button = /-(square|circle|octagon)$/.test(name) && !name.startsWith("message");
    return motion.map((m) => (!under.includes(m) ? m : { ...m, sfx: m === first && !button ? (m.sfx === "shutter" || m.sfx === "vibrate" ? m.sfx : "touch") : "none" }));
  }
  return motion;
}
