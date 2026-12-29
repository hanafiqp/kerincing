// What both pages share: the chosen tone, the mute button, copy buttons, the moving logo.
import { PACKS, setPack } from "../../../studio/audio.js";
import { trigger, stopAllSounds } from "../../../studio/player.js";
import mark from "../../../studio/icons/kerincing.js";

// Kept in the browser, so the choice made on one page holds on the other.
const store = {
  get(k) { try { return localStorage.getItem(`kerincing-${k}`); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(`kerincing-${k}`, v); } catch { /* private window: not kept */ } },
};
export const prefs = { tone: store.get("tone") in PACKS ? store.get("tone") : "crisp", muted: store.get("muted") === "yes" };
export const sound = () => !prefs.muted;
const changed = [];
export const onTone = (fn) => { changed.push(fn); };

export const panOf = (el) => {
  const r = el.getBoundingClientRect();
  return ((r.left + r.width / 2) / innerWidth) * 1.6 - 0.8;
};
export const playIcon = (svg, icon, options) => trigger(svg, icon, { pan: panOf(svg), sound: sound(), ...options });

// Move an icon, silently, when a mouse comes over it. Left alone while it is already playing.
const canHover = matchMedia("(hover: hover)");
export function moveOnHover(el, svg, icon) {
  el.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse" && canHover.matches && !svg.getAnimations({ subtree: true }).length) trigger(svg, icon, { sound: false });
  });
}

// A row of buttons where one is chosen, with the keyboard behaviour of radio buttons.
export function radios(group, onPick) {
  const buttons = [...group.querySelectorAll("[role=radio]")];
  const show = (value) => {
    const on = buttons.find((b) => b.dataset.value === String(value)) ?? buttons[0];
    for (const b of buttons) {
      b.setAttribute("aria-checked", String(b === on));
      b.tabIndex = b === on ? 0 : -1;
    }
  };
  for (const b of buttons) b.addEventListener("click", () => { show(b.dataset.value); onPick(b.dataset.value); });
  group.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = buttons[(buttons.indexOf(document.activeElement) + step + buttons.length) % buttons.length];
    next.focus();
    next.click();
  });
  return show;
}

// ---- mute and tone ----
const mute = document.getElementById("mute");
function setMuted(muted) {
  prefs.muted = muted;
  store.set("muted", muted ? "yes" : "no");
  mute.setAttribute("aria-pressed", String(muted));
  if (muted) stopAllSounds();
}
mute.addEventListener("click", () => {
  setMuted(!prefs.muted);
  if (!prefs.muted) playIcon(logo, mark);
});
const pickers = [...document.querySelectorAll("[data-tones]")].map((el) => radios(el, setTone));
function setTone(tone) {
  prefs.tone = tone;
  store.set("tone", tone);
  setPack(tone);
  if (prefs.muted) setMuted(false); // choosing a tone is asking to hear it
  for (const show of pickers) show(tone);
  for (const fn of changed) fn(tone);
}
const logo = document.querySelector("#mark svg");
moveOnHover(document.querySelector(".top .name"), logo, mark);
mute.setAttribute("aria-pressed", String(prefs.muted));
setPack(prefs.tone);
for (const show of pickers) show(prefs.tone);

// ---- copy buttons: each copies the <code> next to it ----
for (const b of document.querySelectorAll("[data-copy]")) {
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.previousElementSibling.textContent);
      b.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(b.previousElementSibling);
      b.textContent = "Selected";
    }
    setTimeout(() => (b.textContent = "Copy"), 1500);
  });
}
