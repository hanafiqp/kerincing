// Platform tabs and copy buttons.
import { Voice } from "../../../studio/audio.js";
import { targets } from "../code.js";
import { underline } from "./string.js";
import { canRing, onSound, panOf, sound } from "./shared.js";

const said = document.createElement("p"); // read out by screen readers
said.className = "sr";
said.setAttribute("aria-live", "polite");
document.body.append(said);

for (const b of document.querySelectorAll("[data-copy]")) {
  const box = b.parentElement, code = box.querySelector("code"), canvas = box.querySelector("canvas"), wave = canvas && underline(canvas), label = b.querySelector("span");
  let back;
  b.addEventListener("click", async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(code.textContent); } catch { ok = false; getSelection().selectAllChildren(code); }
    label.textContent = ok ? "Copied" : "Selected";
    said.textContent = ok ? "Copied to the clipboard" : "Text selected. Press Command or Control and C to copy it.";
    b.classList.remove("done");
    void b.offsetWidth; // so the drawing starts again on a second press
    b.classList.toggle("done", ok);
    clearTimeout(back);
    back = setTimeout(() => { b.classList.remove("done"); label.textContent = "Copy"; }, 1700);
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

// Point every snippet in the page at another icon. The page is built with "bell" in all of them;
// the text they came from says which ones stand for the file and which for the variable.
export function codesFor(name) {
  const id = name.replace(/-(.)/g, (_, c) => c.toUpperCase());
  const swap = { __name__: name, __id__: id, __snake__: name.replaceAll("-", "_") };
  for (const el of document.querySelectorAll("[data-codes] code")) {
    const t = targets.find((x) => `code-${x.id}` === el.closest(".sheet").id), kinds = (el.closest(".run") ? t.add : t.code).match(/__(name|id|snake)__/g) ?? [];
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let at = 0;
    for (let n; (n = walk.nextNode());) {
      n.source ??= n.data;
      n.data = n.source.replace(/\bbell\b/g, () => swap[kinds[at++]]);
    }
  }
}
