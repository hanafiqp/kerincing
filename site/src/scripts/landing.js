// Landing page. The hero and the beat box import their icons one by one; the full set
// loads only when the icon browser is about to scroll into view.
import { stopAllSounds, reducedMotion, spring } from "../../../studio/player.js";
import { Voice } from "../../../studio/audio.js";
import { mount } from "../../../studio/mount.js";
import { STYLES, applyVariant } from "../../../studio/variants.js";
import cat from "../../../studio/icons/cat.js";
import headphones from "../../../studio/icons/headphones.js";
import cocktail from "../../../studio/icons/cocktail.js";
import partyPopper from "../../../studio/icons/party-popper.js";
import airplane from "../../../studio/icons/airplane.js";
import guitar from "../../../studio/icons/guitar.js";
import iceCream from "../../../studio/icons/ice-cream.js";
import frog from "../../../studio/icons/frog.js";
import toaster from "../../../studio/icons/toaster.js";
import heart from "../../../studio/icons/heart.js";
import drum from "../../../studio/icons/drum.js";
import handbell from "../../../studio/icons/handbell.js";
import typing from "../../../studio/icons/typing.js";
import kentongan from "../../../studio/icons/kentongan.js";

const $ = (id) => document.getElementById(id);
let soundOn = true;
const put = (el, icon, opts) => mount(el, icon, { sound: () => soundOn, ...opts });
const button = (parent, className, label) => {
  const b = document.createElement("button");
  b.className = className;
  if (label) b.setAttribute("aria-label", label);
  parent.append(b);
  return b;
};
const press = (buttons, on) => { for (const b of buttons) b.setAttribute("aria-pressed", String(b === on)); };

// Mouse plays on pointerdown so it feels instant; touch, pen and keyboard on click.
function onPress(el, fn) {
  let last = "";
  el.addEventListener("pointerdown", (e) => { last = e.pointerType; if (last === "mouse" && e.button === 0) fn(); });
  el.addEventListener("click", (e) => { if (e.detail === 0 || last !== "mouse") fn(); last = ""; });
}

$("mute").onclick = () => {
  soundOn = !soundOn;
  if (!soundOn) stopAllSounds();
  $("mute").textContent = soundOn ? "Sound on" : "Sound off";
  $("mute").setAttribute("aria-pressed", String(!soundOn));
};

put($("brandIcon"), handbell, { size: 30 });
put($("footIcon"), handbell, { size: 40 });

// ---- the name: nine bells on a pentatonic scale, so any order sounds fine ----
const NOTES = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
const bounce = spring({ stiffness: 420, damping: 11 });
const letters = [...document.querySelectorAll(".letter")];
function ringLetter(el) {
  const i = Number(el.dataset.note);
  if (soundOn) {
    const v = new Voice((i / (NOTES.length - 1)) * 1.2 - 0.6);
    v.tone(0, NOTES[i], 0.9, { gain: 0.26 });
    v.tone(0, NOTES[i] * 2.76, 0.35, { gain: 0.07 });
  }
  if (!reducedMotion.matches) {
    el.getAnimations().forEach((a) => a.cancel());
    el.animate([{ transform: "scale(1.12, .78) translateY(10%)", easing: bounce.easing }, { transform: "none" }], { duration: bounce.duration });
  }
}
for (const el of letters) onPress(el, () => ringLetter(el));

// ---- icons around the name ----
const SPOTS = [ // x, y, tilt, size
  [cat, "1%", "7%", -8, 92], [headphones, "17%", "3%", 6, 76], [cocktail, "36%", "4%", -5, 70], [partyPopper, "57%", "2%", 6, 80], [airplane, "76%", "4%", -6, 78], [guitar, "91%", "9%", 10, 92],
  [iceCream, "2%", "54%", 8, 84], [frog, "13%", "76%", -6, 88], [toaster, "80%", "76%", 5, 88], [heart, "92%", "55%", -9, 76],
];
const small = matchMedia("(max-width: 900px)").matches;
const floaters = SPOTS.map(([icon, x, y, r, size], i) => {
  const b = button($("floaters"), "floater");
  b.style.cssText = `--x:${x};--y:${y};--r:${r}deg;--d:${-i * 0.7}s`;
  return put(b, icon, { size: small ? 48 : size });
});

// Shake: run up the letters while the icons go off one after another.
let shaking = [];
$("shake").onclick = () => {
  shaking.forEach(clearTimeout);
  shaking = [
    ...letters.map((el, i) => setTimeout(() => ringLetter(el), i * 75)),
    ...floaters.map((f, i) => setTimeout(f.play, 120 + i * 130)),
  ];
};

// ---- beat box ----
const STEPS = 8, STEP_MS = 210;
const tracks = [
  { icon: drum, color: "#ff7a66", start: [0, 4, 5] },
  { icon: kentongan, color: "#ffc93c", start: [2, 6] },
  { icon: handbell, color: "#58d6a4", start: [0, 3] },
  { icon: typing, color: "#6cc4ff", start: [1, 3, 5, 7] },
];
for (const t of tracks) {
  const row = document.createElement("div");
  row.className = "track";
  row.style.setProperty("--t", t.color);
  row.setAttribute("role", "group");
  row.setAttribute("aria-label", t.icon.label);
  $("machine").append(row);
  t.inst = put(button(row, "inst"), t.icon, { size: 48 });
  t.steps = Array.from({ length: STEPS }, (_, i) => {
    const b = button(row, "step", `${t.icon.label}, beat ${i + 1}`);
    b.setAttribute("aria-pressed", String(t.start.includes(i)));
    b.onclick = () => b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    return b;
  });
}
let timer = 0, at = 0;
function tick() {
  for (const t of tracks) {
    t.steps.forEach((b, i) => b.classList.toggle("now", i === at));
    if (t.steps[at].getAttribute("aria-pressed") === "true") t.inst.play();
  }
  at = (at + 1) % STEPS;
}
function stopBeat() {
  clearInterval(timer);
  timer = at = 0;
  for (const t of tracks) t.steps.forEach((b) => b.classList.remove("now"));
  $("play").textContent = "Play";
}
function startBeat() {
  if (timer) return;
  tick();
  timer = setInterval(tick, STEP_MS);
  $("play").textContent = "Stop";
}
$("play").onclick = () => (timer ? stopBeat() : startBeat());
$("surprise").onclick = () => {
  for (const t of tracks) t.steps.forEach((b, i) => b.setAttribute("aria-pressed", String(Math.random() < (i % 2 ? 0.25 : 0.45))));
  startBeat();
};
$("clear").onclick = () => {
  stopBeat();
  for (const t of tracks) t.steps.forEach((b) => b.setAttribute("aria-pressed", "false"));
};
document.addEventListener("visibilitychange", () => document.hidden && stopBeat());
new IntersectionObserver(([e]) => { if (!e.isIntersecting) stopBeat(); }).observe($("beat")); // never play unseen

// ---- icon browser ----
const PAGE = 48;
async function openBrowser() {
  let icons;
  try {
    ({ all: icons } = await import("../../../studio/icons/index.js"));
  } catch {
    $("grid").innerHTML = `<p class="note">The icons did not load. Reload the page to try again.</p>`;
    return;
  }
  let group = "All", shown = PAGE, picked = icons.find((i) => i.name === "cat") ?? icons[0], style = "fun", color;

  const groups = ["All", ...[...new Set(icons.map((i) => i.group))].sort()];
  const groupButtons = groups.map((g) => {
    const b = button($("groups"), "");
    b.textContent = g;
    b.onclick = () => { group = g; shown = PAGE; press(groupButtons, b); draw(); };
    return b;
  });
  press(groupButtons, groupButtons[0]);

  function draw() {
    const words = $("q").value.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = icons.filter((i) => (group === "All" || i.group === group) &&
      words.every((w) => `${i.name} ${i.label} ${i.group} ${i.story}`.toLowerCase().includes(w)));
    $("grid").replaceChildren();
    if (!hits.length) {
      const p = Object.assign(document.createElement("p"), { className: "note", textContent: "Nothing rings a bell. Try another word, or the All group." });
      $("grid").append(p);
    }
    for (const icon of hits.slice(0, shown)) {
      const b = button($("grid"), "tile");
      put(b, icon, { size: 52 });
      b.dataset.name = icon.name;
      b.setAttribute("aria-pressed", String(icon === picked));
      b.addEventListener("click", () => { picked = icon; press($("grid").children, b); show(); });
    }
    $("more").hidden = hits.length <= shown;
  }

  let big;
  function show() {
    // A fresh button each time: mount() adds its listeners to the element.
    const el = $("bigIcon").cloneNode(false);
    el.removeAttribute("aria-label");
    el.removeAttribute("title");
    $("bigIcon").replaceWith(el);
    big = put(el, picked, { size: 112, style, color });
    $("pickName").textContent = picked.label;
    $("pickStory").textContent = picked.story;
    $("pickCmd").textContent = `npx kerincing add ${picked.name}`;
  }
  const restyle = () => { applyVariant(big.svg, style, picked, { size: 112, color }); big.play(); };

  const styleButtons = STYLES.map((s) => {
    const b = button($("styles"), "");
    b.textContent = s;
    b.onclick = () => { style = s; press(styleButtons, b); restyle(); };
    return b;
  });
  press(styleButtons, styleButtons[STYLES.indexOf(style)]);
  const COLORS = [["Own color", undefined, "conic-gradient(#ff7a66, #ffc93c, #58d6a4, #6cc4ff, #b08cff, #ff7a66)"], ["Coral", "#ff7a66"], ["Yellow", "#ffc93c"], ["Green", "#2fb380"], ["Blue", "#3d8bff"], ["Purple", "#8e5cf0"]];
  const colorButtons = COLORS.map(([name, value, bg]) => {
    const b = button($("colors"), "", name);
    b.style.setProperty("--c0", bg ?? value);
    b.onclick = () => { color = value; press(colorButtons, b); restyle(); };
    return b;
  });
  press(colorButtons, colorButtons[0]);

  $("q").oninput = () => { shown = PAGE; draw(); };
  $("more").onclick = () => { shown += PAGE; draw(); };
  $("picked").hidden = false;
  show();
  draw();
}
const near = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  near.disconnect();
  openBrowser();
}, { rootMargin: "600px" });
near.observe($("icons"));

// ---- copy buttons ----
async function copy(b, text) {
  try {
    await navigator.clipboard.writeText(text);
    b.textContent = "Copied";
  } catch {
    b.textContent = "Select it";
  }
  setTimeout(() => (b.textContent = "Copy"), 1500);
}
for (const b of document.querySelectorAll("[data-copy]")) b.onclick = () => copy(b, b.dataset.copy);
if ($("pickCopy")) $("pickCopy").onclick = () => copy($("pickCopy"), $("pickCmd").textContent);
