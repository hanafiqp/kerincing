// A thing with a sign: calendar-plane, bell-off, shield-car. Put together here from the drawings of the things and the signs in marks.mjs.
import { all } from "../../../studio/icons/index.js";
import { parse } from "../../draw/tree.mjs";
import { C, P, R, cut, dot, fit, part, uncut } from "../kit.mjs";
import { BACK, MARKS } from "../marks.mjs";
import { SAY } from "../solid-says.mjs";
import { APP } from "../../family/app-pairs.mjs";
import files from "./files.mjs"; import hotel from "./hotel.mjs"; import kolibri from "./kolibri.mjs"; import money from "./money.mjs"; import people from "./people.mjs";
import signs from "./signs.mjs"; import tech from "./tech.mjs"; import tools from "./tools.mjs"; import travel from "./travel.mjs";
const SETS = Object.assign({}, files, hotel, kolibri, money, people, signs, tech, tools, travel), icons = new Map(all.map((i) => [i.name, i]));
const drawn = (n) => { const v = SETS[n]; if (!v || v === true) throw new Error(`no drawing of ${n}`); return (Array.isArray(v) ? v : v.draw).flat().join(""); };
const stepsOf = (n) => SETS[n].motion ?? icons.get(n).motion;

const SMALL = { s: 0.88, x: -3, y: -2.6 }; // room for a sign at the lower right
const SLASH = P("M6.5 6.5 L41.5 41.5"), CENTER = [36.5, 36.5];
// How each thing stands. as: the simple icon it is drawn like · like: an icon that has a sign already; the thing stands as it does there
// d: a drawing of its own · fit: how it makes room · on: the sign is on the thing, here [x, y, size] · at: the sign is not at the lower right but here · say: hints for the solid style
const THINGS = {
  user: { like: "user-check" }, folder: { like: "folder-lock" }, file: { like: "file-clock" }, mail: { like: "mail-plus" }, bell: { like: "bell-plus" }, calendar: { like: "calendar-user" }, "map-pin": { like: "map-pin-check", say: SAY["map-pin-check"] },
  "credit-card": { like: "credit-card-plus" }, airplane: { like: "airplane-plus" }, database: { like: "database-plus" }, truck: { like: "truck-check" }, bag: { like: "bag-check" }, package: { like: "package-search" },
  // Drawn here: the icon itself has no simple drawing in the other sets, or one that leaves no room.
  browser: { d: R(4, 6, 36, 32, 6) + P("M4 15.5 H40") + dot(10.5, 10.9, 1.9) },
  "message": { d: P("M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z") },
  "message-circle": { d: P("M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z") },
  "message-square": { d: P("M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z") },
  battery: { fit: { s: 0.88, x: -3, y: -5.2 } }, warehouse: { fit: { s: 0.88, x: -3, y: -1.2 } }, // low enough to stand on the ground, so the solid style fills it
  shield: { as: "shield", fit: { s: 0.9, x: -4, y: -2.4 } }, cloud: { d: P("M12.5 35 A8.7 8.7 0 0 1 11.6 17.7 A11 11 0 0 1 32.8 16.3 A9.4 9.4 0 0 1 32.5 35 Z") },
  lock: { d: P("M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z") + P("M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5") },
  diamond: { d: P("M12 6 H32 L40 17 L22 39 L4 17 Z M4 17 H40") }, pencil: { d: P("M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z M23 11.5 L32.5 21") }, "sd-card": { d: P("M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z M16 13 V18.5 M23.5 13 V18.5") },
  "usb-drive": { d: P("M11 18.5 H29 V37 A4 4 0 0 1 25 41 H15 A4 4 0 0 1 11 37 Z M14.5 18.5 V6 H25.5 V18.5") }, webcam: { d: C(24, 20, 14.5) + C(24, 20, 5) + P("M14 42.5 H34"), fit: {} }, radio: { d: R(4.5, 16, 39, 26, 5) + P("M12 16 L34 5.5") + C(15.5, 29, 5) + P("M28 25 H36 M28 33 H36"), fit: {} },
  smartwatch: { d: R(9, 12, 23, 23, 5.5) + P("M14 12 L15.5 5 H25.5 L27 12 M14 35 L15.5 42 H25.5 L27 35") }, mouse: { d: P("M20 5 A11.5 11.5 0 0 1 31.5 16.5 V29.5 A11.5 11.5 0 0 1 8.5 29.5 V16.5 A11.5 11.5 0 0 1 20 5 Z M20 12.5 V18") },
  flashlight: { d: P("M12 5.5 H36 V13 L30.5 20.5 V42.5 H17.5 V20.5 L12 13 Z M24 27 V30.5"), fit: {} }, bluetooth: { d: P("M10 13 L32 32 L21.5 41 V4.5 L32 13 L10 32") }, list: { d: P("M14.5 9.5 H41 M14.5 21 H41 M14.5 32.5 H30") + dot(6, 9.5, 2.7) + dot(6, 21, 2.7) + dot(6, 32.5, 2.7) },
  "coins-stack": { d: C(15.5, 26.5, 11) + P("M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11"), fit: {}, say: { under: { 1: "M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z" } } }, tag: { as: "price-tag" }, copy: { as: "copy-pages" }, save: { as: "save-disk" }, alarm: { as: "alarm-clock" }, grid: { as: "layout-grid" }, filter: { as: "filter-funnel" }, eye: { as: "eye-open" }, link: { as: "link-chain" }, mic: { as: "microphone", fit: { s: 0.92, x: -5, y: -1.5 } },
  plug: { as: "power-plug" }, router: { as: "wifi-router" }, trash: { as: "trash-can" }, video: { as: "video-camera" }, cart: { as: "shopping-cart" }, refresh: { d: P("M10 20 A14.5 14.5 0 0 1 37 17.5 M38 9.5 V18 H29.5 M38 28 A14.5 14.5 0 0 1 11 30.5 M10 38.5 V30 H18.5"), fit: {} }, repeat: { d: P("M7.5 25.7 V14 H36 M31 7.8 L37 14 L31 20.2 M40.5 22.3 V34 H12 M17 27.8 L11 34 L17 40.2"), fit: {} },
};

// thing: the signs it comes with. A sign with another name in front of it: "next:right" is calendar-next, with an arrow to the right.
const LIST = {
  "user": "heart off up down warning question code dollar bolt eye bell home mail phone map-pin vip:crown briefcase camera mic chat calendar flag snooze:moon key",
  "folder": "heart star gear sync code user clock off edit warning share link eye key image music video book mail calendar home globe bolt dollar bookmark camera play shield archive right left chart",
  "file": "user heart gear warning music video off star share link eye key mail calendar home globe bell bookmark camera tag shield pin question sync percent bolt play mic",
  "mail": "minus warning lock heart star clock user gear edit off bell up down share link eye bolt question dollar code flag pin calendar gift globe image key book",
  "message": "minus search warning lock star clock code user off edit dollar share link bell phone image music play mic pin calendar globe map-pin",
  "bell": "x dot clock gear minus search lock heart edit star user warning question bolt snooze:moon mail calendar eye map-pin code",
  "cloud": "plus sync lock gear code minus search star clock user warning bolt share link eye key dollar bell image music file folder",
  "server": "check x plus lock gear warning minus search off star clock user edit bolt share eye key bell sync download upload code flame",
  "database": "minus x search lock gear sync download warning star edit user clock bolt share link eye key off bell code cloud",
  "browser": "plus x check search lock code gear minus off heart star user edit share link eye key dollar bell sync download upload home mail play image",
  "calendar": "star search lock gear off next:right previous:left up down dollar repeat:sync question bolt share code edit warning bell home map-pin plane car train bus bed food coffee flag tag pin link phone mail book sun camera trophy briefcase gift",
  "heart": "plus minus off x check search lock edit clock user bolt share up down",
  "star": "plus minus off x check search clock edit user gear up down",
  "image": "x off minus check up down edit search lock heart star user warning share link eye code sync cloud",
  "phone": "plus x forwarded:right paused:pause lock heart search check clock star gear user warning bolt dollar map-pin mail snooze:moon mic",
  "lock": "check x clock user plus minus gear bolt key eye code cloud",
  "shield": "plus off user search minus gear bolt code heart star key question dollar clock edit download sync eye link wifi home cloud mail globe file card plane car bed",
  "book": "plus minus x check search lock heart bookmark up down star clock edit gear user question off headphones image music code globe eye share download",
  "bookmark": "minus x off heart star lock search user share eye link up down",
  "clipboard": "plus minus x clock edit heart search lock gear warning dollar share download off link code",
  "sticky-note": "plus minus x check edit off heart star search clock user warning",
  "copy": "minus x off",
  "list": "plus minus x heart star clock search edit lock gear user sync share",
  "save": "plus check x off edit lock clock warning down up",
  "printer": "check x off plus minus warning lock search clock wifi gear edit bolt sync",
  "archive": "plus minus x check up down star lock clock search gear",
  "cart": "heart off lock star clock user bolt right left up down dollar percent gift gear search",
  "mic": "plus x check minus lock search gear warning bolt user",
  "map": "plus minus x check search heart star lock edit clock user share link eye download off",
  "map-pin": "minus x search heart star lock clock gear warning bolt user bed food coffee wine car bus train plane camera home bell link share eye book music cart dollar tag sun snow",
  "globe": "plus x check lock clock search off star gear edit warning bolt link eye user minus dollar share code download key pin",
  "home": "plus minus x check lock heart search gear star clock warning bolt user wifi bell key dollar eye off code shield drop flame plug sun snow car",
  "clock": "plus minus x check up down off edit gear search user bolt warning play pause sync dollar snooze:moon sun left right",
  "alarm": "plus minus x check off star edit gear snooze:moon sun",
  "flag": "plus minus x off heart star lock search warning user clock",
  "tag": "plus minus x check off heart star lock edit search gear percent dollar bolt",
  "ticket": "plus minus x star heart lock clock edit search off user dollar up down share download plane music",
  "credit-card": "minus lock off heart gear search user warning bolt percent dollar shield up down sync eye",
  "banknote": "plus minus x check up down lock clock search off warning percent sync",
  "bag": "plus minus x heart search lock star clock right left up down dollar percent gift gear share",
  "diamond": "plus minus x check heart star search dollar",
  "briefcase": "plus x check lock star clock search gear edit user minus warning dollar off",
  "package": "minus lock up down heart star clock off warning question return:left gear link share map-pin bolt",
  "monitor": "plus check x play pause gear up down off minus lock search heart code warning clock wifi user bolt share link eye cloud sync bell",
  "laptop": "check x off plus minus lock code search heart gear download play clock user warning share link cloud wifi",
  "smartphone": "plus check x lock gear off heart star search code dollar wifi bluetooth charging:bolt download warning minus music clock user share link bell mail globe map-pin",
  "camera": "plus minus x check gear off heart star lock search bolt clock up edit user cloud sync wifi download bell sun",
  "video": "plus minus x check heart star lock clock search gear edit user warning code share download",
  "webcam": "off",
  "keyboard": "off lock bluetooth check x plus minus search gear wifi",
  "mouse": "off check bluetooth x lock",
  "headphones": "off plus check x bluetooth charging:bolt minus wifi gear mic",
  "radio": "off",
  "router": "off check x plus gear warning bolt",
  "plug": "off check x plus minus warning bolt",
  "bluetooth": "x check off",
  "wifi": "plus x check lock gear warning minus search clock bolt share",
  "volume": "plus minus",
  "battery": "plus off",
  "layers": "plus minus x up down check lock search gear edit eye",
  "grid": "plus minus x check search gear lock edit off sync",
  "filter": "plus minus x check edit off lock star search gear",
  "search": "code heart user plus minus lock gear edit warning file map-pin off eye",
  "eye": "plus check x lock clock search gear minus warning",
  "trash": "x check off plus minus warning up",
  "pencil": "plus minus x check off clock search gear",
  "link": "minus x check lock edit search gear clock user warning share",
  "git-branch": "plus minus x check lock search",
  "key": "plus x check off minus lock clock edit gear search bolt cloud home car",
  "bot": "plus minus x check off gear search clock code bolt warning question edit user",
  "bulb": "plus check off gear question bolt x lock heart search star edit code leaf",
  "zap": "off",
  "flashlight": "off",
  "megaphone": "off check plus x bolt clock",
  "umbrella": "off check x plus bolt",
  "wrench": "off",
  "refresh": "off",
  "repeat": "off",
  "message-square": "text plus minus check x question warning code more quote heart star lock user search off",
  "tablet": "check x plus off lock gear search clock edit user code wifi",
  "terminal": "plus x check off warning",
  "speaker": "plus x off bluetooth minus check wifi gear",
  "tv": "off play check x plus minus lock clock search gear wifi warning bolt",
  "smartwatch": "check x bolt heart off bell",
  "hard-drive": "check x lock download upload off warning plus minus clock search gear sync bolt",
  "usb-drive": "check x lock plus off",
  "sd-card": "check x lock plus off warning",
  "cpu": "check x bolt gear off plus minus lock warning search code flame",
  "fingerprint": "check x lock off plus",
  "webhook": "check x off plus",
  "truck": "x plus clock off warning search return:left star map-pin charging:bolt dollar user snow",
  "newspaper": "check plus x search heart star clock off share",
  "wallet": "plus minus x check lock dollar up down off heart clock gear search user warning bolt percent shield sync",
  "receipt": "percent dollar euro pound check x off plus search clock lock edit user warning up down mail share download",
  "trophy": "check plus x lock off heart search user clock up",
  "pill": "check plus x off clock",
  "syringe": "check plus x off",
  "thermometer": "plus minus off check",
  "brain": "bolt search lock heart gear",
  "car": "plus check x off lock electric:bolt warning search heart clock minus star gear edit user dollar map-pin wifi oil:drop",
  "bus": "check x clock off star search lock warning map-pin dollar",
  "bed": "check x plus off clock star heart search user dollar snooze:moon",
  "passport": "check x lock clock plus search warning globe plane",
  "office-tower": "plus check x search gear lock user warning dollar",
  "users": "check x plus minus search gear lock star heart off clock warning",
  "gift-wrap": "check x plus heart star clock search off percent",
  "airplane": "search star heart warning map-pin dollar wifi user",
  "suitcase": "check x plus clock lock search star heart warning user tag map-pin",
  "train": "check x plus clock search star heart lock off warning map-pin dollar",
  "bicycle": "check x plus clock lock heart off map-pin charging:bolt",
  "ship": "check x clock star off map-pin",
  "hotel-building": "check x plus star heart search clock warning dollar map-pin percent",
  "restaurant-front": "plus star heart search clock percent",
  "shop-front": "plus star heart search clock percent",
  "film-reel": "check x plus heart star clock search",
  "music-note": "check x plus minus heart star clock search off edit share download",
  "stopwatch": "check x plus pause play off",
  "notebook": "check x plus heart star search edit",
  "school": "check x plus search",
  "hospital": "check x plus search clock",
  "bank": "check x lock clock dollar warning",
  "graduation-cap": "check plus star search",
  "piggy-bank": "check x plus minus heart dollar percent lock",
  "coins-stack": "check x plus minus up down",
  "coffee-cup": "check x plus heart off clock",
  "cutlery": "check x plus heart off clock search star",
  "wine-glass": "check off heart star",
  "leaf": "check plus off",
  "flame": "check plus off",
  "paw-print": "check plus heart search off",
  "bug": "plus minus lock",
  "puzzle-piece": "check x plus minus gear",
  "deploy-rocket": "check x plus off clock",
  "message-circle": "check x plus minus search question warning info heart star lock code user text more quote bolt dollar share edit gear bell phone play image reply:left percent music smile off",
};
const LONG = { gear: "settings", up: "arrow-up", down: "arrow-down", left: "arrow-left", right: "arrow-right" };

const inner = new Set(["mark", "hands", "shackle"]);
const strip = (m, keep) => m.replace(/<g data-part="([^"]+)">|<\/g>/g, (() => { const open = []; return (t, p) => { if (t === "</g>") return open.pop() ? t : ""; open.push(keep.includes(p)); return keep.includes(p) ? t : ""; }; })());
// Where the slash would cover what tells the thing apart, that stands somewhere else.
const OFF = {
  clock: C(24, 24, 19) + part("hands0", P("M29.5 11.5 V18.5 H36")),
  image: R(5, 7, 38, 34, 6) + P("M6.5 34.5 L15 25.5 L27 38") + part("sun", dot(33, 16.5, 3.4)),
  server: part("unit1", R(5, 6, 38, 15.5, 5) + part("led1", dot(34, 13.7, 2.7))) + part("unit2", R(5, 26.5, 38, 15.5, 5) + part("led2", dot(13.5, 34.3, 2.7))),
};
// A slash leaves the whole square to the thing, so it is drawn at its own size when it has a drawing of its own.
const whole = (thing) => [THINGS[thing]?.as, thing].find((n) => SETS[n] && SETS[n] !== true);
function make(thing, kind, name) {
  const icon = icons.get(name), full = kind === "off" && whole(thing), t = kind === "off" && OFF[thing] ? { d: OFF[thing], fit: {} } : full ? { as: full, fit: {} } : THINGS[thing] ?? {}, source = t.like ?? t.as ?? thing;
  // the thing, where it leaves room for the sign
  let body, steps, room = 6.4, how = t.fit ?? (t.d || t.like ? {} : SMALL);
  if (t.on) how = t.fit ?? {};
  if (t.like) { const d = drawn(t.like), u = uncut.find((q) => q.left !== q.markup && d.includes(q.left)); if (!u) throw new Error(`${t.like} is not cut`); body = u.markup; steps = stepsOf(t.like).filter((s) => !inner.has(s.part)); }
  else body = fit(t.d ?? drawn(source), how);
  const main = icon.motion.find((s) => s.part && !inner.has(s.part))?.part ?? "base";
  const off = kind === "off", raw = off ? SLASH : MARKS[kind]; if (!raw) throw new Error(`no sign ${kind}`);
  const [x, y, k] = t.on && !off ? t.on : [...(t.at && !off ? t.at : CENTER), 1], sign = fit(raw, { s: k, x: x - 24 - 12.5 * k, y: y - 24 - 12.5 * k });
  const back = !t.on && !off && BACK[kind] ? /d="([^"]*)"/.exec(fit(P(BACK[kind]), { s: k, x: x - 24 - 12.5 * k, y: y - 24 - 12.5 * k }))[1] : "";
  // what moves: the part of the thing the icon moves, if this drawing has it, else all of it
  const own = steps?.map((s) => s.part).filter((p) => body.includes(`data-part="${p}"`)) ?? [], has = (p) => body.includes(`data-part="${p}"`), src = t.d || t.like ? [] : stepsOf(source);
  const twin = src.find((s) => s.part === main || `${s.part}0` === main), keep = own.length ? own : has(main) && !inner.has(main) ? [main] : twin && has(twin.part) && `${twin.part}0` === main ? [twin.part] : [];
  body = strip(body, keep); if (keep.length && !own.length && keep[0] !== main) body = body.replaceAll(`data-part="${keep[0]}"`, `data-part="${main}"`);
  if (!keep.length) body = part(main, body);
  const p2 = ([a, b]) => [+((a - 24) * (how.s ?? 1) + 24 + (how.x ?? 0)).toFixed(1), +((b - 24) * (how.s ?? 1) + 24 + (how.y ?? 0)).toFixed(1)];
  const thingSteps = steps && own.length ? steps : icon.motion.filter((s) => s.part && !inner.has(s.part)).slice(0, 1).map((s) => {
    const same = twin?.verb === s.verb && keep.length ? { ...(twin.hinge && { hinge: p2(twin.hinge) }), ...(twin.pivot && { pivot: p2(twin.pivot) }) } : null;
    if (s.verb === "open" && !same) return { verb: "slide", part: s.part, by: [0, -2], hold: 60, material: s.material === "paper" ? "paper" : "switch", ...(s.sfx && { sfx: s.sfx }) };
    return { ...s, ...same };
  });
  const moved = [x - 35.6, y - 34.6], signSteps = icon.motion.filter((s) => inner.has(s.part)).map((s) => (s.pivot ? { ...s, pivot: s.part === "mark" && !/pencil|write/.test(s.sfx ?? "") ? [x, y] : [+(s.pivot[0] + moved[0]).toFixed(1), +(s.pivot[1] + moved[1]).toFixed(1)] } : s));
  const say = t.d ? null : SAY[t.like ?? source], shift = (d) => /d="([^"]*)"/.exec(fit(P(d), how))[1];
  return { draw: [t.on && !off ? body : cut(body, sign, room, back), part("mark", sign)].join(""), motion: [...thingSteps, ...signSteps], say: { ...say, ...(say?.under && { under: Object.fromEntries(Object.entries(say.under).map(([n, d]) => [n, shift(d)])) }), ...t.say }, pair: true };
}
const out = {};
// The pairs for apps, of things that have a simple drawing. The others are simple already: they take bold.
const app = Object.values(APP).flatMap((g) => Object.entries(g)).filter(([thing]) => THINGS[thing] || (SETS[thing] && SETS[thing] !== true)).map(([thing, [, signs]]) => [thing, signs]);
for (const [thing, kinds] of [...Object.entries(LIST), ...app]) for (const w of kinds.split(" ")) {
  const [called, kind = called] = w.split(":"), name = [`${thing}-${LONG[called] ?? called}`, `${thing}-${called}`, `${called}-${thing}`, `${LONG[called] ?? called}-${thing}`].find((n) => icons.has(n));
  if (!name) throw new Error(`there is no icon for ${thing} with ${called}`);
  out[name] = make(thing, kind, name);
}
export default out;
