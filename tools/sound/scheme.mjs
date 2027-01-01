// The sound scheme: which icon sounds like what, and why.
//
//   1. Same meaning, same sound; another meaning, another sound. Plus sounds the same bare, on a square
//      and on a circle. Backspace never sounds like braces.
//   2. An animal is heard only where the animal is (CREATURES). A sign sounds like a sign.
//   3. An icon is quick: signs about 1 s, things 1.6 s (timeFor in studio/bodies.js). Sounds are never squeezed.
//
// The generator (tools/family/make.mjs) applies this table; scheme.test.mjs checks the written icons.

import { APP, LONG } from "../family/app-pairs.mjs";

const say = (sound, names) => Object.fromEntries(names.trim().split(/\s+/).map((n) => [n, sound]));

// Icons by name: the sound of the step that tells the story. The other steps are silent.
export const SOUNDS = {
  // Basics
  // Two of a thing (check-double, chevrons) never sound like one. scheme.test.mjs compares every Basic sign with every other.
  ...say("checks", "check-double"),
  ...say("leapup", "chevrons-up"),
  ...say("leapdown", "chevrons-down"),
  ...say("leap", "chevrons-left chevrons-right"),
  ...say("sup", "superscript"),
  ...say("sub", "subscript"),
  ...say("root", "square-root"),
  ...say("tuck", "bookmark"),
  ...say("card", "club spade layout-kanban"),
  ...say("greek", "pi omega sigma alpha beta delta lambda mu phi theta partial"),
  ...say("endless", "infinity"),
  ...say("round", "flower-shape"),
  ...say("dashes", "circle-dashed"),
  ...say("percent", "percent"),
  ...say("rec", "record"),
  ...say("glow", "bulb"),
  ...say("greet", "user"),
  ...say("nudge", "move-horizontal move-vertical move-diagonal move-diagonal-2"),
  ...say("merge", "arrows-merge git-merge shapes-unite table-merge union-set"),
  ...say("tie", "ampersand"), ...say("twirl", "asterisk"),
  ...say("countdown", "sort-descending sort-9-1 sort-z-a"),
  ...say("hash", "hash-tag"),
  ...say("tune", "sliders slider-control"),
  ...say("view", "image"), ...say("off", "battery-empty"), ...say("spread", "share"),
  ...say("flap", "flag"),
  ...say("depart", "arrow-up-from-line arrow-up-from-dot arrow-down-from-line arrow-left-from-line arrow-right-from-line"),
  ...say("arrive", "arrow-down-to-dot arrow-left-to-line arrow-right-to-line chevron-first chevron-last arrow-to-top arrow-to-bottom"),
  ...say("bend", "corner-left-up corner-right-up corner-left-down corner-right-down corner-down-left corner-up-right corner-down-right corner-up-left arrow-elbow-left arrow-elbow-right"),
  ...say("uturn", "u-turn-up u-turn-down u-turn-left u-turn-right"),
  ...say("drip", "teardrop"),
  ...say("greater", "greater-than greater-equal"),
  ...say("lesser", "less-than less-equal"),
  ...say("corners", "shapes"),
  ...say("on", "power"),
  ...say("connect", "bluetooth"),
  ...say("swap", "sort swap-vertical arrow-left-right git-compare list-reorder"),
  ...say("erase", "backspace"), ...say("key", "pilcrow"), ...say("pair", "braces brackets parentheses"),
  ...say("same", "equal"), ...say("clash", "not-equal"), ...say("split", "divide"), ...say("updown", "plus-minus"), ...say("near", "approximate tilde arrow-wave"),
  ...say("grow", "arrows-out chevrons-left-right chevron-expand"), ...say("shrink", "arrows-in chevrons-down-up chevrons-right-left"),
  ...say("count", "sort-ascending"), ...say("dots", "more-vertical"),
  ...say("loop", "rotate-left rotate-right"), ...say("stamp", "copyright registered"),
  ...say("coin", "bitcoin-sign cent-sign dollar-sign euro-sign pound-sign rupiah-sign yen-sign"),
  ...say("swipe", "slash"), ...say("charge", "battery-charging"), ...say("stepup", "caret-up"), ...say("stepdown", "caret-down"),
  ...say("step", "caret-left caret-right"), ...say("zap", "zap"), ...say("clasp", "briefcase"),
  // Shapes: a tap on every corner, or one round note
  ...say("corners", "square rhombus triangle hexagon pentagon octagon trapezoid parallelogram rectangle rectangle-vertical square-dashed cross-shape cone pyramid-shape cube badge"),
  ...say("round", "circle squircle oval capsule cylinder semicircle quarter-circle circle-half ring-shape crescent"),
  // Arrows: up rises, down falls, left and right are heard on that side
  ...say("rise", "arrow-up-left"),
  ...say("fall", "arrow-down-right"),
  // The same signs drawn by hand, without a button around them
  ...say("rise", "arrow-up arrow-up-right"), ...say("fall", "arrow-down arrow-down-left"), ...say("glide", "arrow-left arrow-right"), ...say("stepup", "chevron-up"), ...say("stepdown", "chevron-down"), ...say("step", "chevron-left chevron-right"),
  ...say("drop", "download"), ...say("sent", "upload"), ...say("grow", "maximize"), ...say("shrink", "minimize"), ...say("pause", "pause"), ...say("pair", "quote"), ...say("loop", "refresh"), ...say("look", "search"), ...say("sparkle", "star"), ...say("halt", "stop"), ...say("signal", "wifi"),
  // How full: one note for every bar
  ...say("level", "battery-medium battery-high battery-full signal-low signal-medium signal-high signal-full"), ...say("alert", "battery-warning battery-low"),

  // The rest of the interface (every group isSign() knows, not only Basic). Things on a screen, by what they do.
  // Layout: a panel locks into place, opens or closes; lines and blocks are counted out
  ...say("latch", "layout-header layout-footer layout-sidebar layout-navbar layout-center panel-left panel-right panel-top panel-bottom split-view"),
  ...say("grow", "panel-left-open panel-right-open panel-top-open panel-bottom-open"), ...say("shrink", "panel-left-close panel-right-close panel-top-close panel-bottom-close"),
  ...say("rows", "layout-columns layout-rows layout-list layout-timeline layout-three-columns columns-2 columns-3 columns-4 rows-2 rows-3 rows-4"),
  ...say("dots", "layout-grid layout-bento layout-masonry layout-dashboard grid-2x2 grid-2x3 grid-3x2 grid-3x3 grid-dots"),
  ...say("count", "layout-cards"), ...say("stepdown", "accordion-ui dropdown-select"), ...say("glide", "carousel"), ...say("ping", "layout-hero"), ...say("pop", "modal-window browser-window"), ...say("write", "wireframe"),
  // Charts: bars stack up, a pen draws the line, a circle goes round
  ...say("count", "chart-grouped chart-stacked chart-histogram chart-step chart-combo chart-pyramid bar-chart-horizontal presentation-chart leaderboard"),
  ...say("write", "line-chart area-chart chart-spline chart-sparkline chart-bell-curve chart-box-plot"),
  ...say("rise", "chart-up trending-up"), ...say("fall", "chart-down trending-down chart-burndown funnel-chart"), ...say("stepdown", "chart-waterfall"),
  ...say("loop", "donut-chart chart-polar"), ...say("corners", "chart-radar chart-quadrant"), ...say("dots", "chart-treemap heatmap scatter-chart"), ...say("rows", "chart-gantt"),
  ...say("split", "chart-org sitemap list-tree"), ...say("glide", "chart-sankey"), ...say("look", "chart-search"), ...say("cog", "chart-settings settings-gear"), ...say("level", "gauge"),
  ...say("grow", "progress-25 progress-50 progress-bar chart-bullet"), ...say("success", "kpi-target"), ...say("heartbeat", "activity-pulse message-circle-heart"),
  // Text: a key for a letter, a pen for a line, a sweep for what is struck out
  ...say("typing", "align-left align-center align-right align-justify"), ...say("glide", "indent-decrease indent-increase list-indent list-outdent list-arrow"), ...say("key", "heading-one heading-3 heading-4 heading-5 heading-6"),
  ...say("dots", "list-bullet"), ...say("count", "list-number sort-1-9 sort-a-z"), ...say("rows", "list-dash table-of-contents"),
  ...say("swipe", "text-italic text-strikethrough"), ...say("stamp", "text-bold"), ...say("write", "text-underline text-overline text-highlight scribble signature-line"), ...say("erase", "text-clear"),
  ...say("grow", "text-size text-uppercase line-height letter-spacing list-expand"), ...say("shrink", "list-collapse"), ...say("split", "page-break"),
  ...say("stepup", "text-align-top"), ...say("step", "text-align-middle"), ...say("stepdown", "text-align-bottom text-wrap"),
  // Arranging shapes
  ...say("latch", "align-objects-left align-objects-right align-objects-top align-objects-bottom align-objects-center align-objects-middle snap-to-grid group-objects"),
  ...say("split", "shapes-exclude ungroup-objects"), ...say("near", "shapes-intersect"), ...say("dots", "distribute-horizontal distribute-vertical"), ...say("same", "flip-horizontal flip-vertical"),
  ...say("rise", "bring-to-front"), ...say("fall", "send-to-back"), ...say("grow", "margin aspect-ratio"), ...say("shrink", "padding"),
  // Math: a name for something is one clear note
  ...say("ping", "function-sign function-fx variable-x"), ...say("near", "intersect-set"),
  ...say("latch", "element-of subset-of"), ...say("swipe", "empty-set"), ...say("write", "integral"),
  // Arrows
  ...say("rise", "arrow-big-up arrow-curve-up external-link"), ...say("fall", "arrow-big-down arrow-curve-down"),
  ...say("glide", "arrow-big-left arrow-big-right arrow-exit log-out cursor-arrow"),
  ...say("latch", "arrow-enter log-in"), ...say("split", "arrow-split arrows-split"), ...say("loop", "arrow-loop arrows-cycle arrow-spiral undo redo"), ...say("write", "arrow-zigzag"),
  ...say("grow", "fullscreen zoom-in"), ...say("nudge", "move-drag"), ...say("shrink", "zoom-out"), ...say("rows", "menu-burger"), ...say("dots", "more-dots"),
  // Browser, forms, code, cursors, tables
  ...say("step", "browser-tabs date-picker table-cell"), ...say("shrink", "incognito"), ...say("pair", "code-slash"), ...say("typing", "web-domain terminal text-area text-input"), ...say("rise", "web-speed"),
  ...say("stepup", "toggle-on number-stepper"), ...say("stepdown", "toggle-off"), ...say("key", "button-click command-key cursor-click cursor-hand"), ...say("success", "captcha checkbox"), ...say("ping", "radio-button git-commit"), ...say("sparkle", "rating-stars"),
  ...say("pair", "code-block code-braces code-brackets"), ...say("split", "git-branch git-fork"), ...say("glide", "git-pull-request"),
  ...say("loop", "cursor-loading loader-spinner"), ...say("add", "copy-plus"), ...say("clasp", "cursor-grab"), ...say("dots", "drag-handle"), ...say("latch", "pin"),
  ...say("rows", "table-column table-row"), ...say("fall", "table-filter"), ...say("latch", "table-freeze table-header"), ...say("loop", "table-pivot"), ...say("split", "table-split"),

  // Other groups: sounds that were borrowed from an animal that is not there
  ...say("brass", "crown medal-podium person-podium trophy-star face-party"),
  ...say("zap", "car-battery defibrillator high-voltage"), ...say("hum", "battery-cell light-tube magnet-field power-line"), ...say("sizzle", "tv-retro"),
  ...say("wind", "cave cloud-moon ghost"), ...say("fire", "jack-o-lantern"), ...say("sparkle", "moon-full witch-hat cloud-sun"), ...say("round", "moon-new border-radius"), ...say("touch", "tombstone"),
  ...say("deny", "face-angry"), ...say("bubble", "face-sick"), ...say("swoosh", "face-cowboy steering-wheel"), ...say("success", "face-smile tic-tac-toe"), ...say("step", "face-nerd"), ...say("shrink", "face-annoyed text-lowercase"),
  ...say("loop", "face-dizzy file-gif lollipop chart-sunburst"), ...say("typing", "file-php"), ...say("grow", "sunrise progress-75"), ...say("ping", "ear"), ...say("signal", "hearing-aid"), ...say("count", "family"), ...say("rise", "hand-point-up"),
  ...say("rustle", "nurse-cap"), ...say("dots", "vector-embedding"), ...say("same", "zodiac-gemini"), ...say("stepdown", "footnote"), ...say("updown", "gender-intersex"), ...say("latch", "periodic-element"),
  ...say("squish", "bacteria cheese-wheel"), ...say("pop", "lips olive"), ...say("boing", "person-stretching"), ...say("cog", "screw telescope"),
};
// Steps where a second sound belongs to the story: a list, one for each step.
export const STEPS = {
  "heading-two": ["key", "key"], // it hops twice
  "list-check": ["step", "step", "success"],
  "message-circle": ["pop"],
  // A window with a mark on it: the window is touched, the mark tells the news.
  ...Object.fromEntries(Object.entries({ x: "deny", check: "success", plus: "add", minus: "remove", off: "off", lock: "latch", search: "look", settings: "cog", code: "typing" }).map(([mark, sound]) => [`browser-${mark}`, ["touch", sound]])),
};
// Signs that keep the sound of the real thing they show.
export const OWN = new Set("arrow-bounce link-broken".split(" "));

// Things that have a fuller sound of their own when they are drawn big, without a button around them.
export const THINGS = new Set("bell camera heart home key terminal user anchor archive at-sign battery bed book bus calendar cloud crown flame folder globe headphones image layers leaf log-in log-out map-pin moon package rewind shield sun ticket train trophy umbrella volume pi sigma baht-sign cedi-sign dong-sign franc-sign lira-sign naira-sign peso-sign ruble-sign rupee-sign shekel-sign taka-sign won-sign".split(" "));

// Sounds that are an animal's own voice, and the only icons that may use them besides those named here.
export const CREATURES = {
  meow: "cat pet-carrier", woof: "dog fox paw-print", howl: "wolf", roar: "lion tiger dragon zodiac-leo", growl: "bear", moo: "cow barn zodiac-taurus", baa: "sheep zodiac-capricorn", bleat: "goat zodiac-aries",
  oink: "pig", neigh: "horse rocking-horse chess-knight", quack: "duck", cluck: "chicken turkey rooster", croak: "frog", trumpet: "elephant", hoot: "owl cuckoo-clock",
  chirp: "bird bird-cage bird-house cricket-insect statue", buzz: "bee beehive bug bug-off ladybug",
};
// An animal with a sign (dog-check) shows the animal too.
for (const [thing, [, signs]] of Object.values(APP).flatMap(Object.entries)) for (const s in CREATURES)
  if (CREATURES[s].split(" ").includes(thing)) CREATURES[s] += signs.split(" ").map((w) => ` ${thing}-${LONG[w] ?? w}`).join("");

// What the signs of an interface may use: the sounds made for signs, and a few things that everybody knows by ear.
export const FOR_SIGNS = new Set("none touch key erase pair same clash split updown near grow shrink count rows dots loop rise fall glide step stepup stepdown corners round stamp swipe play pause halt ping look write signal level cog latch vibrate zap charge clasp off add remove deny success alert query sent drop typing coin sparkle shutter phone-ring bike-bell heartbeat rustle clink music pop rattle crunch bubble motor checks leapup leapdown leap sup sub root percent hash greater lesser countdown swap endless merge nudge depart arrive bend uturn on rec glow greet turn knock flap tuck card tune connect greek twirl tie dashes drip view spread".split(" "));

const basic = (icon) => /^(Basic|(Signs|Things) on a )/.test(icon.group);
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
