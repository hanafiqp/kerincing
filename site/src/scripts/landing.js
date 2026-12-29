import { icons, wheel, styled } from "../landing-icons.js";
import { prefs, sound, onTone, radios, moveOnHover, playIcon } from "./shared.js";
import { wavePath } from "./wave.js";
import { PACKS, Voice, render, playBuffer } from "../../../studio/audio.js";
import { presets } from "../../../studio/sounds.js";
import { reducedMotion, trigger, renderSound } from "../../../studio/player.js";
import { mount } from "../../../studio/mount.js";
import { STYLES } from "../../../studio/variants.js";

const $ = (id) => document.getElementById(id);
const live = (el, icon) => { // an icon drawn at build time: make it play
  const svg = el.querySelector("svg");
  moveOnHover(el, svg, icon);
  el.addEventListener("click", () => playIcon(svg, icon));
  return svg;
};

// ---- the ring of icons and the strap of bells ----
for (const el of document.querySelectorAll(".rim")) live(el, icons[el.dataset.icon]);

const bells = [...document.querySelectorAll(".jingle")];
const swing = (svg, amount) => {
  if (reducedMotion.matches) return;
  const a = [1, -0.7, 0.45, -0.25, 0.1, 0].map((k) => ({ transform: `rotate(${k * amount}deg)`, easing: "ease-in-out" }));
  svg.animate([{ transform: "none" }, ...a], { duration: 900 });
};
function ring(i, { loud = true, dir = 1 } = {}) {
  swing(bells[i], 26 * dir);
  for (const n of [i - 1, i + 1]) if (bells[n]) swing(bells[n], 9 * dir);
  if (!loud || !sound()) return;
  // Lower on the left, higher on the right. The partials do not line up, as in a real small bell.
  const r = bells[i].getBoundingClientRect(), f = 1500 * 2 ** ((i / (bells.length - 1)) * 1.4);
  const v = new Voice(((r.left + r.width / 2) / innerWidth) * 1.8 - 0.9);
  v.tone(0, f, 0.7, { gain: 0.16, attack: 0.001 });
  v.tone(0, f * 2.32, 0.4, { gain: 0.07, attack: 0.001 });
  v.tone(0.004, f * 3.85, 0.18, { gain: 0.04, attack: 0.001 });
  v.noise(0, 0.012, { filter: "highpass", f: 5200, gain: 0.12, attack: 0.001 });
}
// Passing over a bell swings it. Pressing rings it, and holding the button down lets you sweep.
let last = -1, lastX = 0, pressedWith = "";
const bellAt = (e) => bells.indexOf(document.elementFromPoint(e.clientX, e.clientY)?.closest(".hang")?.firstElementChild);
$("strap").addEventListener("pointerdown", (e) => {
  last = bellAt(e);
  pressedWith = e.pointerType;
  e.target.releasePointerCapture?.(e.pointerId);
  if (last >= 0 && e.pointerType === "mouse") { e.preventDefault(); ring(last); }
});
$("strap").addEventListener("click", (e) => { if (pressedWith !== "mouse") { const i = bellAt(e); if (i >= 0) ring(i); } });
addEventListener("pointermove", (e) => {
  if (scrollY > innerHeight || (e.pointerType !== "mouse" && !e.buttons)) return;
  const i = bellAt(e), dir = Math.sign(e.clientX - lastX) || 1;
  lastX = e.clientX;
  if (i === last) return;
  last = i;
  if (i >= 0) ring(i, { loud: e.buttons > 0, dir: -dir });
}, { passive: true });
bells.forEach((_, i) => setTimeout(() => swing(bells[i], 16), 250 + i * 55)); // once, on arrival

// ---- folders ----
for (const folder of document.querySelectorAll(".folder")) {
  const box = folder.querySelector(".case"), front = folder.querySelector(".front"), peeks = [...folder.querySelectorAll(".peek")];
  const svgs = peeks.map((p) => live(p, icons[p.dataset.icon]));
  let kept = false; // opened by a press, so it stays open when the mouse leaves
  const set = (open) => {
    if (folder.classList.contains("open") === open) return;
    folder.classList.toggle("open", open);
    front.setAttribute("aria-expanded", String(open));
    peeks.forEach((p, i) => {
      p.tabIndex = open ? 0 : -1;
      if (open) setTimeout(() => folder.classList.contains("open") && trigger(svgs[i], icons[p.dataset.icon], { sound: false }), 220 + i * 90);
    });
  };
  box.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") set(true); });
  box.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !kept) set(false); });
  front.addEventListener("click", () => {
    kept = !kept;
    set(kept);
    if (sound()) {
      const r = box.getBoundingClientRect();
      presets[kept ? "rustle" : "click"](new Voice(((r.left + r.width / 2) / innerWidth) * 1.6 - 0.8), 0, 0.3);
    }
  });
}

// ---- left and right ----
{
  const ride = $("ride"), road = $("road"), speakers = [...document.querySelectorAll(".speaker")];
  const icon = icons.bajaj;
  ride.innerHTML = icon.svg;
  const svg = ride.firstElementChild;
  let at = 0, played = 0, dragging = false; // at: -1 left .. 1 right
  const place = (v) => {
    at = Math.max(-1, Math.min(1, v));
    ride.style.setProperty("--at", at);
    ride.setAttribute("aria-valuenow", Math.round(at * 100));
    ride.setAttribute("aria-valuetext", Math.abs(at) < 0.05 ? "Middle" : `${Math.round(Math.abs(at) * 100)}% ${at < 0 ? "left" : "right"}`);
  };
  const play = () => {
    played = performance.now();
    trigger(svg, icon, { pan: at, sound: sound() });
    speakers.forEach((s, i) => {
      const loud = Math.min(1, 1 + (i ? at : -at));
      if (reducedMotion.matches || loud < 0.05) return;
      for (const cone of s.querySelectorAll("i")) cone.animate([{ scale: 1 }, { scale: 1 + 0.16 * loud }, { scale: 1 }], { duration: 110, iterations: 8 });
    });
  };
  const follow = (e) => {
    const r = road.getBoundingClientRect(), w = ride.offsetWidth;
    ride.classList.toggle("back", ((e.clientX - r.left - w / 2) / (r.width - w)) * 2 - 1 < at);
    place(((e.clientX - r.left - w / 2) / (r.width - w)) * 2 - 1);
  };
  road.addEventListener("pointerdown", (e) => { dragging = true; road.setPointerCapture(e.pointerId); follow(e); if (e.pointerType === "mouse") play(); });
  road.addEventListener("pointermove", (e) => { if (!dragging) return; follow(e); if (performance.now() - played > 700) play(); });
  const drop = (e) => { if (dragging) { dragging = false; if (e.pointerType !== "mouse" || performance.now() - played > 300) play(); } };
  road.addEventListener("pointerup", drop);
  road.addEventListener("pointercancel", () => (dragging = false));
  ride.addEventListener("keydown", (e) => {
    const v = { ArrowLeft: at - 0.2, ArrowDown: at - 0.2, ArrowRight: at + 0.2, ArrowUp: at + 0.2, Home: -1, End: 1, Enter: at, " ": at }[e.key];
    if (v === undefined) return;
    e.preventDefault();
    ride.classList.toggle("back", v < at);
    place(v);
    play();
  });
  place(0);
}

// ---- a sound in layers ----
{
  const SECONDS = 1.3, icon = icons.kerincing, svg = $("again").querySelector("svg"), path = $("wave").firstElementChild, head = $("playhead");
  const buttons = [...$("layers").children], on = new Set(buttons.map((b) => b.dataset.layer));
  const parts = {
    strike: (v) => { v.noise(0, 0.02, { filter: "highpass", f: 3600, gain: 0.6, attack: 0.001 }); v.noise(0.21, 0.015, { filter: "highpass", f: 3600, gain: 0.35, attack: 0.001 }); },
    ring: (v) => { v.tone(0, 2093, 0.9, { gain: 0.2, attack: 0.001 }); v.tone(0, 4856, 0.5, { gain: 0.08, attack: 0.001 }); },
    crowd: (v) => presets.jingle(v, 0.02),
  };
  let buffer, stop, turn = 0;
  const build = async () => {
    const mine = ++turn;
    const tone = { ...PACKS[prefs.tone] };
    tone.room = on.has("room") ? Math.max(0.5, tone.room * 2) : 0; // more than usual, so the layer can be heard
    const made = await render((v) => { for (const k in parts) if (on.has(k)) parts[k](v); }, { tone, seconds: SECONDS });
    if (mine !== turn) return false;
    buffer = made;
    // One fixed scale, so taking a layer away makes the picture smaller too.
    path.setAttribute("d", wavePath(buffer, 640, 140, { scale: 0.62 }));
    return true;
  };
  const play = () => {
    stop?.();
    stop = sound() ? playBuffer(buffer) : null;
    trigger(svg, icon, { sound: false });
    head.getAnimations().forEach((a) => a.cancel());
    head.animate([{ left: "0%", opacity: 1 }, { left: "100%", opacity: 1, offset: 0.98 }, { left: "100%", opacity: 0 }], { duration: SECONDS * 1000 });
  };
  for (const b of buttons) b.addEventListener("click", async () => {
    const k = b.dataset.layer;
    on.has(k) ? on.delete(k) : on.add(k);
    b.setAttribute("aria-pressed", String(on.has(k)));
    if (await build()) play();
  });
  $("again").addEventListener("click", () => buffer && play());
  onTone(async () => { if (await build()) play(); });
  // Drawn when the section comes near, so the first screen does not wait for it.
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    await build();
    for (const b of document.querySelectorAll(".tones.detailed button")) {
      b.querySelector("path").setAttribute("d", wavePath(await renderSound(icon, { tone: b.dataset.value, seconds: 1 }), 160, 32));
    }
  }, { rootMargin: "600px" });
  io.observe($("wave"));
}

// ---- ten looks ----
{
  const draw = (name) => {
    for (const cell of $("tens").children) {
      const b = document.createElement("button"); // a fresh one each time: mount() adds its listeners to it
      b.type = "button";
      b.setAttribute("aria-label", `Play ${icons[name].label}, ${cell.dataset.style}`);
      cell.firstElementChild.replaceWith(b);
      const { svg } = mount(b, icons[name], { style: cell.dataset.style, size: 72, sound });
      b.removeAttribute("title");
      moveOnHover(b, svg, icons[name]);
    }
  };
  const show = radios($("styled"), draw);
  show(styled[0]);
  draw(styled[0]);
}
