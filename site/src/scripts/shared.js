// What both pages share: the chosen tone, the mute button, copy buttons, the moving logo.
import { PACKS, setPack, audioReady, unlockAudio } from "../../../studio/audio.js";
import { trigger, stopAllSounds, sounding } from "../../../studio/player.js";
import { glass } from "./glass.js";
import cup from "../../../studio/icons/coffee-cup.js";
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

// For sounds of the page itself (a copy button, the folder). Icons are not placed by where they stand:
// that would drown the left and right of their own motion. Only the strings (chime.js) and the bajaj are.
export const panOf = (el) => {
  const r = el.getBoundingClientRect();
  return ((r.left + r.width / 2) / innerWidth) * 1.6 - 0.8;
};
export const playIcon = (svg, icon, options) => trigger(svg, icon, { sound: sound(), ...options });

// ---- sound on hover ----
// A browser gives no sound before the first click, tap or key press on the page. canRing() says
// whether a hover may be heard now; onSound(fn) runs fn from a click, once sound is on.
export const canRing = () => sound() && audioReady();
export async function onSound(fn) {
  if (sound() && !audioReady()) { await unlockAudio(); woke(); }
  fn();
}
const waking = [];
export const onWake = (fn) => { waking.push(fn); };
const woke = () => { if (audioReady()) for (const fn of waking.splice(0)) fn(); };
for (const type of ["pointerup", "keydown"]) addEventListener(type, async () => {
  if (!sound() || audioReady()) return;
  await unlockAudio();
  woke();
}, { capture: true });

// Play an icon when a mouse comes over it and stays a moment: softer than a press, and never
// while it is already playing, or while many others are.
const canHover = matchMedia("(hover: hover)");
export function moveOnHover(el, svg, icon, { wait = 45, volume = 0.45, wants } = {}) {
  let timer;
  el.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse" || !canHover.matches) return;
    timer = setTimeout(() => {
      if (!svg.getAnimations({ subtree: true }).length) {
        const { sound = true, motion = true } = wants?.() ?? {}; // the switches in the studio
        trigger(svg, icon, { sound: sound && canRing() && sounding() < 8, volume, ...(motion ? {} : { reduced: true }) });
      }
    }, wait);
  });
  el.addEventListener("pointerleave", () => clearTimeout(timer));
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
for (const el of document.querySelectorAll(".cup")) moveOnHover(el.closest(".treat") ?? el, el.querySelector("svg"), cup); // the coffee links
mute.setAttribute("aria-pressed", String(prefs.muted));
setPack(prefs.tone);
for (const show of pickers) show(prefs.tone);

// ---- the menu bar: plain at the top of the page, a floating piece of glass once it scrolls ----
const bar = document.querySelector(".top .bar");
const lift = () => bar.parentElement.classList.toggle("up", scrollY > 24);
addEventListener("scroll", lift, { passive: true });
lift();
glass(bar);
