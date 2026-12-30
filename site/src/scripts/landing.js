import { icons, styled } from "../landing-icons.js";
import { prefs, sound, onTone, onSound, onWake, radios, moveOnHover, playIcon } from "./shared.js";
import { tally } from "./plays.js";
import { chime } from "./chime.js";
import { Line, linePath, shape } from "./line.js";
import { PACKS, Voice, render, playBuffer } from "../../../studio/audio.js";
import { presets } from "../../../studio/sounds.js";
import { reducedMotion, trigger, renderSound } from "../../../studio/player.js";
import { mount } from "../../../studio/mount.js";
import { STYLES } from "../../../studio/variants.js";

const $ = (id) => document.getElementById(id);
const live = (el, icon) => { // an icon drawn at build time: make it play
  const svg = el.querySelector("svg");
  moveOnHover(el, svg, icon);
  el.addEventListener("click", () => { playIcon(svg, icon); tally(icon.name); });
  return svg;
};

// ---- the strings ----
const strum = chime($("hero"), icons);
$("wake").addEventListener("click", () => {
  if (prefs.muted) $("mute").click();
  onSound(strum);
});
const named = () => { $("wake").querySelector("span").textContent = "Strum the strings"; };
onWake(named);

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
  const SECONDS = 1.3, icon = icons.kerincing, svg = $("again").querySelector("svg"), line = new Line($("wave"));
  const buttons = [...$("layers").children], on = new Set(buttons.map((b) => b.dataset.layer));
  const parts = {
    strike: (v) => { v.noise(0, 0.02, { filter: "highpass", f: 3600, gain: 0.6, attack: 0.001 }); v.noise(0.21, 0.015, { filter: "highpass", f: 3600, gain: 0.35, attack: 0.001 }); },
    ring: (v) => { v.tone(0, 2093, 0.9, { gain: 0.2, attack: 0.001 }); v.tone(0, 4856, 0.5, { gain: 0.08, attack: 0.001 }); },
    crowd: (v) => presets.jingle(v, 0.02),
  };
  let buffer, stop, seconds = 1, turn = 0;
  const build = async () => {
    const mine = ++turn;
    const tone = { ...PACKS[prefs.tone] };
    tone.room = on.has("room") ? Math.max(0.5, tone.room * 2) : 0; // more than usual, so the layer can be heard
    if (!on.has("room")) tone.wide = 0;
    const made = await render((v) => { for (const k in parts) if (on.has(k)) parts[k](v); }, { tone, seconds: SECONDS });
    if (mine !== turn) return false;
    buffer = made;
    const s = shape(buffer);
    seconds = s.seconds;
    line.set(s, { scale: 0.72 }); // one fixed scale, so taking a layer away makes the line quieter too
    return true;
  };
  const play = () => {
    stop?.();
    stop = sound() ? playBuffer(buffer) : null;
    trigger(svg, icon, { sound: false });
    line.play(seconds);
  };
  for (const b of buttons) b.addEventListener("click", async () => {
    const k = b.dataset.layer;
    on.has(k) ? on.delete(k) : on.add(k);
    b.setAttribute("aria-pressed", String(on.has(k)));
    if (await build()) play();
  });
  $("again").addEventListener("click", () => { if (buffer) { play(); tally(icon.name); } });
  onTone(async () => { if (await build()) play(); });
  // Drawn when the section comes near, so the first screen does not wait for it.
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    await build();
    for (const b of document.querySelectorAll(".tones.detailed button")) {
      b.querySelector("path").setAttribute("d", linePath(shape(await renderSound(icon, { tone: b.dataset.value, seconds: 1.4 })), 160, 32));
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
      b.addEventListener("click", () => tally(name));
      const { svg } = mount(b, icons[name], { style: cell.dataset.style, size: 72, sound });
      b.removeAttribute("title");
      moveOnHover(b, svg, icons[name]);
    }
  };
  const show = radios($("styled"), draw);
  show(styled[0]);
  draw(styled[0]);
}
