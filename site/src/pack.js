// The Kolibri pack (studio/custom/kolibri/) and how its icons connect to the main set, both ways.
const files = import.meta.glob("../../studio/custom/kolibri/**/*.svg", { query: "?raw", import: "default", eager: true });
export const pack = Object.entries(files).map(([path, svg]) => ({ svg: svg.trim(), solid: path.includes("/solid/"), name: path.split("/").pop().replace(".svg", "") })).sort((a, b) => a.name.localeCompare(b.name));
const line = new Map(pack.map((i) => [i.name, i]).sort((a, b) => a[1].solid - b[1].solid).reverse()); // the line drawing wins over the solid one
// Icons whose name says nothing about what else looks like them.
const KIN = { car: ["car", "taxi", "sports-car", "racing-car", "police-car", "car-electric"], kolibri: ["bird", "bird-dove", "parrot", "peacock"], "baby-face": ["face-baby", "baby-bottle", "face-smile", "pacifier"], lotus: ["lotus", "flower", "tulip"], "more-dots": ["more-dots", "more-circle", "more-square", "more-vertical"], cutlery: ["cutlery", "restaurant-front", "fork", "menu-card"], "git-merge": ["git-merge", "arrows-merge", "git-branch"] };
const LOOSE = new Set(["check", "plus", "heart", "star", "open", "closed", "up", "line", "text", "cup", "tree", "bag", "card"]); // too common to mean "similar"

const VARIANT = new Set("check minus plus x off lock clock search settings heart star user bolt warning question code dollar shield arrow dot add edit play pause wifi bell circle square percent euro pound refund".split(" ")); // car-check is still a car: show other cars first

/** Up to `most` icons of the main set that show the same thing. The same name comes first. */
export function similar(name, all, most = 6) {
  if (KIN[name]) return KIN[name].map((n) => all.find((i) => i.name === n)).filter(Boolean).slice(0, most);
  const own = name.split("-").filter((w) => !LOOSE.has(w)), score = (i) => {
    if (i.name === name) return 100;
    const words = i.name.split("-"), hits = own.filter((w) => words.includes(w)).length;
    return hits && hits * 10 - words.length - (words.some((w) => VARIANT.has(w) && !own.includes(w)) ? 6 : 0) + (words.at(-1) === own.at(-1) ? 2 : 0);
  };
  return all.map((i) => [score(i), i]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).slice(0, most).map(([, i]) => i);
}
/** The Kolibri icon for an icon of the main set: the same name, or else the same thing. */
export function inPack(name) {
  if (line.has(name)) return { icon: line.get(name), same: true };
  const kin = Object.entries(KIN).find(([, names]) => names.includes(name));
  if (kin) return { icon: line.get(kin[0]), same: false };
  const word = name.split("-").find((w) => line.has(w) && !LOOSE.has(w));
  return word ? { icon: line.get(word), same: false } : undefined;
}
