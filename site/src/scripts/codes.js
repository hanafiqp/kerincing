// Platform tabs and copy buttons.
import { Voice } from "../../../studio/audio.js";
import { underline } from "./string.js";
import { canRing, onSound, panOf, sound } from "./shared.js";

const said = document.createElement("p"); // read out by screen readers
said.className = "sr";
said.setAttribute("aria-live", "polite");
document.body.append(said);

// The text of a file on this site. Safari only lets a page copy during the press itself, so the
// clipboard gets the promise at once and waits for the file, instead of the other way round.
const copyFile = (path) => navigator.clipboard.write([new ClipboardItem({ "text/plain": fetch(path).then(async (r) => {
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return new Blob([await r.text()], { type: "text/plain" });
}) })]);

for (const b of document.querySelectorAll("[data-copy]")) {
  const box = b.parentElement, code = box.querySelector("code"), canvas = box.querySelector("canvas"), wave = canvas && underline(canvas), label = b.querySelector("span"), name = label.textContent, from = b.dataset.copy;
  let back;
  b.addEventListener("click", async () => {
    let ok = true;
    try { await (from ? copyFile(from) : navigator.clipboard.writeText(code.textContent)); } catch { ok = false; if (code) getSelection().selectAllChildren(code); }
    label.textContent = ok ? "Copied" : code ? "Selected" : "Not copied";
    said.textContent = ok ? "Copied to the clipboard" : code ? "Text selected. Press Command or Control and C to copy it." : "Not copied. Use the link next to the button to read it.";
    b.classList.remove("done");
    void b.offsetWidth; // so the drawing starts again on a second press
    b.classList.toggle("done", ok);
    clearTimeout(back);
    back = setTimeout(() => { b.classList.remove("done"); label.textContent = name; }, 1700);
    if (!ok) return;
    wave?.((b.getBoundingClientRect().left + 20 - box.getBoundingClientRect().left) / box.clientWidth, 10);
    onSound(() => {
      if (!canRing()) return;
      const v = new Voice(panOf(b), undefined, undefined, 0.6);
      v.strike(0, 1568, 0.35, "bell", { gain: 0.24 });
      v.strike(0.07, 2349, 0.5, "bell", { gain: 0.24 });
    });
  });
}

let chosen; // the same platform in every set of tabs, and on the next visit
try { chosen = localStorage.getItem("kerincing-platform"); } catch { /* not kept */ }
for (const set of document.querySelectorAll("[data-codes]")) {
  const tabs = [...set.querySelectorAll("[role=tab]")], slide = set.querySelector(".slide"), list = set.querySelector(".tabs");
  const place = () => {
    const t = tabs.find((x) => x.getAttribute("aria-selected") === "true");
    slide.style.width = `${t.offsetWidth}px`;
    slide.style.height = `${t.offsetHeight}px`;
    slide.style.transform = `translate(${t.offsetLeft}px, ${t.offsetTop}px)`;
  };
  const pick = (tab) => {
    for (const t of tabs) {
      t.setAttribute("aria-selected", String(t === tab));
      t.tabIndex = t === tab ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = t !== tab;
    }
    place();
  };
  for (const t of tabs) t.addEventListener("click", () => {
    pick(t);
    try { localStorage.setItem("kerincing-platform", t.id); } catch { /* not kept */ }
  });
  list.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = tabs[(tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length];
    next.focus();
    next.click();
  });
  pick(tabs.find((t) => t.id === chosen) ?? tabs[0]);
  new ResizeObserver(place).observe(list);
}

// Fill every snippet on the page with what was chosen.
export function codesFor({ name }, { style, size, color, bold, tone, sound, motion }) {
  const pack = tone === "crisp" || !sound ? null : ['import { setPack } from "./kerincing/audio.js";', `setPack("${tone}"); // once, for every icon`];
  const off = [["sound", sound], ["motion", motion]].filter(([, on]) => !on).map(([key]) => key);
  const does = motion ? (sound ? "Moves and sounds" : "Moves, no sound") : sound ? "Sounds, no motion" : "A still picture";
  const now = {
    name, id: name === "package" ? "packageIcon" : name.replace(/-(.)/g, (_, c) => c.toUpperCase()) /* package is a word JavaScript keeps for itself */, snake: name.replaceAll("-", "_"), look: style, size,
    color: color ? ` color="${color}"` : "", colorJs: color ? `, color: "${color}"` : "",
    offJsx: (bold ? " bold" : "") + off.map((k) => ` ${k}={false}`).join(""), offVue: (bold ? " bold" : "") + off.map((k) => ` :${k}="false"`).join(""), offJs: (bold ? ", bold: true" : "") + off.map((k) => `, ${k}: false`).join(""),
    ask: motion ? (sound ? "It should move and ring when it is pressed." : "It should move when it is pressed, without sound.") : sound ? "It should ring when it is pressed, without moving." : "Keep it still and silent.",
    tone: pack ? `\n${pack.join("\n")}` : "", toneIn: pack ? `\n  ${pack.join("\n  ")}` : "",
  };
  for (const el of document.querySelectorAll("[data-codes] [data-k]")) el.textContent = now[el.dataset.k];
  for (const el of document.querySelectorAll("[data-gets]")) el.textContent = does;
}
