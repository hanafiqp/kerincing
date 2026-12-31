// The studio. Every icon gets its button at once, so the layout and search are exact; a drawing is
// made, and kept up to date, only while its button is near the screen. The drawings come group by group:
// until then an icon is only its name, label, group and story.
import { mount } from "../../../studio/mount.js";
import { trigger, renderSound } from "../../../studio/player.js";
import { PACKS, Voice } from "../../../studio/audio.js";
import { STYLES, applyVariant } from "../../../studio/variants.js";
import { list as all, load } from "virtual:icons";
import { stillOf } from "./still.js";
import { wordsOf, matches } from "../../../studio/aliases.js";
import { prefs, sound, canRing, onTone, onSound, radios, moveOnHover } from "./shared.js";
import { codesFor } from "./codes.js";
import { Line, linePath, shape } from "./line.js";
import { chooser, getter } from "./late.js";
import { calm, underline } from "./string.js";
import { dots } from "./dots.js";
import { onPlays, playsOf, tally, words } from "./plays.js";
import { glass } from "./glass.js";
import { inPack } from "../pack.js";
import { dropWaiting, glassPicture, hidePicture, showPicture, warmUp } from "./glass-sheet.js";

const $ = (id) => document.getElementById(id);
const COLORS = [
  ["own", "The icon's own colors", undefined, "conic-gradient(#e5484d, #f7a516, #1f9d55, #2f6feb, #8e4ec6, #e5484d)"],
  ["ink", "Ink", "#1b2340"], ["red", "Red", "#e5484d"], ["orange", "Orange", "#f76b15"], ["green", "Green", "#1f9d55"], ["blue", "Blue", "#2f6feb"], ["purple", "Purple", "#8e4ec6"], ["pink", "Pink", "#d6409f"],
];
const url = new URL(location.href), asked = (k, list, or) => (list.includes(url.searchParams.get(k)) ? url.searchParams.get(k) : or);
const basic = (g) => (g === "Basics" ? 2 : g.startsWith("Basic ") ? 1 : 0); // the everyday sets come first
const groups = [...new Set(all.map((i) => i.group))].sort((a, b) => basic(b) - basic(a) || a.localeCompare(b));
const state = { sound: true, motion: true, size: 40, color: undefined, style: asked("style", STYLES, "fun"), group: asked("group", groups, ""), simple: url.searchParams.has("simple") };
const twins = new Set(all.map((i) => i.simple)), alone = (i) => !i.simple && !twins.has(i.name); // a clock is simple already, so it has no simple version
const forApps = (i) => i.simple || alone(i);
const bold = (i) => state.simple && !i.simple; // among the simple ones it gets their line and color
const inGroup = (g) => all.filter((i) => (!g || i.group === g) && (!state.simple || forApps(i))).length;
if (!inGroup(state.group)) state.group = ""; // a link to a group that has no simple icon
state.icon = all.find((i) => i.name === url.searchParams.get("icon")) ?? all.find((i) => (!state.simple || forApps(i)) && (state.group ? i.group === state.group : i.name === (state.simple ? "bell-simple" : "bell"))) ?? all[0];

// The icon, style and group live in the address, so a link opens on the same view.
function remember() {
  url.searchParams.set("icon", state.icon.name);
  url.searchParams.set("style", state.style);
  if (state.group) url.searchParams.set("group", state.group);
  else url.searchParams.delete("group");
  if (state.simple) url.searchParams.set("simple", "");
  else url.searchParams.delete("simple");
  history.replaceState(null, "", url);
}

// How an icon plays here: the switches next to the code, and the mute button of the whole site.
const playing = { sound: () => state.sound && sound(), motion: () => state.motion };

// ---- the grid ----
const tiles = [], near = new Set();
let version = 0; // goes up with every new style or color
const live = (t) => {
  hidePicture(t.svg);
  t.svg.classList.remove("resting");
  applyVariant(t.svg, state.style, t.icon, { size: state.size, color: state.color, bold: bold(t.icon) });
};
const pictureOf = (t) => (state.style === "glass" ? glassPicture(t.icon, { ...state, svg: t.svg }) : null);
function dress(t) {
  if (t.version === version) return;
  t.version = version;
  rest(t);
}
// A resting Glass icon is a picture, a moving one the real drawing: its filter is far too slow for a
// whole grid. Every other style is always the real drawing.
async function rest(t) {
  const mine = t.version;
  let p = pictureOf(t);
  if (p?.then) p = await p;
  if (mine !== version || mine !== t.version) return;
  if (!p) return live(t);
  if (moves(t).length) return;
  showPicture(t.svg, p);
  t.svg.classList.add("resting");
}
const moves = (t) => t.svg.getAnimations({ subtree: true }).filter((a) => a.effect.target !== t.svg);
// Called as an icon is about to move.
function wake(t) {
  if (state.style !== "glass" || calm.matches) return;
  if (t.svg.classList.contains("resting") || t.svg.dataset.variant !== "glass") live(t);
  const settle = async () => {
    const now = moves(t);
    await Promise.allSettled(now.map((a) => a.finished));
    if (moves(t).length) return settle();
    if (state.style === "glass") rest(t);
  };
  requestAnimationFrame(settle);
}
const ready = getter({ tiles, load, came: (list) => list.forEach(show), lost: (yes) => { $("lost").hidden = !yes; } });
function show(t) {
  if (t.svg || !near.has(t)) return;
  const still = state.style === "glass";
  t.svg = mount(t.button, t.icon, { style: still ? "solid" : state.style, size: state.size, color: state.color, bold: bold(t.icon), sound: playing.sound, motion: () => { wake(t); return playing.motion(); } }).svg;
  t.svg.style.width = t.svg.style.height = "var(--size)";
  t.version = version;
  if (still) { t.svg.classList.add("resting"); rest(t); }
  t.button.removeAttribute("title"); // the name shows in our own label
  moveOnHover(t.button, t.svg, t.icon, { wait: 90, volume: 0.3, wants: () => { wake(t); return state; } });
}
const watch = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const t = tiles[e.target.dataset.i];
    if (!e.isIntersecting) { near.delete(t); continue; }
    near.add(t);
    if (t.svg) dress(t);
    else if (t.icon.svg) show(t);
    else ready(t).catch(() => {}); // it says so itself, and shows the tiles when they come
  }
}, { rootMargin: "400px" });
// Fetch a group well before it scrolls into view.
const ahead = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { ahead.unobserve(e.target); load(e.target.dataset.group).catch(() => {}); }
}, { rootMargin: "1600px" });

const sections = groups.map((group) => {
  const el = document.createElement("section"), h = document.createElement("h2"), grid = document.createElement("div");
  el.className = "set";
  el.dataset.group = group;
  h.textContent = group;
  grid.className = "grid";
  el.append(h, grid);
  const own = all.filter((i) => i.group === group).map((icon) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.i = tiles.length;
    button.setAttribute("aria-label", icon.label);
    grid.append(button);
    const t = { icon, button, words: wordsOf(icon, alone(icon)) };
    button.addEventListener("click", async () => {
      const late = !t.svg; // no drawing yet, so nothing on the tile that could play
      tally(icon.name);
      if ((await choose(t)) && late) onSound(() => mounted?.play());
    });
    tiles.push(t);
    watch.observe(button);
    return t;
  });
  $("stage").append(el);
  ahead.observe(el);
  return { el, group, own };
});
$("boot").remove();

function filter() {
  const typed = $("q").value;
  let any = false;
  for (const s of sections) {
    let shown = 0;
    for (const t of s.own) {
      const ok = (!state.group || s.group === state.group) && (!state.simple || forApps(t.icon)) && matches(t.words, typed);
      t.button.hidden = !ok;
      if (ok) shown++;
    }
    s.el.hidden = !shown;
    any ||= shown > 0;
  }
  $("empty").hidden = any;
  $("unsimple").hidden = !state.simple;
  $("wanted").href = `/request/?icon=${encodeURIComponent($("q").value.trim())}`;
  $("clear").hidden = !$("q").value;
}

// Icons near the mouse swell, most for the closest.
let mouse = null, swelling = false;
const swollen = new Set();
const swell = () => {
  swelling = false;
  const reach = 105, todo = [];
  for (const t of near) {
    if (!t.svg || t.button.hidden) continue;
    const r = t.button.getBoundingClientRect(), far = mouse ? Math.hypot(r.left + r.width / 2 - mouse[0], r.top + r.height / 2 - mouse[1]) : reach;
    if (far < reach) todo.push([t, 1 + 0.42 * Math.cos((far / reach) * (Math.PI / 2)) ** 2]);
    else if (swollen.has(t)) todo.push([t, 1]);
  }
  for (const [t, k] of todo) {
    t.svg.style.scale = k === 1 ? "" : k.toFixed(3);
    if (k === 1) swollen.delete(t); else swollen.add(t);
  }
};
const swellSoon = () => { if (!swelling && !calm.matches) { swelling = true; requestAnimationFrame(swell); } };
$("stage").addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mouse = [e.clientX, e.clientY]; swellSoon(); } }, { passive: true });
$("stage").addEventListener("pointerleave", () => { mouse = null; swellSoon(); tip.classList.remove("on"); });

// One name label for the whole grid, under the tile with the mouse or the keyboard.
const tip = $("tip");
const label = (e) => {
  const b = e.target.closest?.(".grid button");
  if (!b || (e.type === "focusin" && !b.matches(":focus-visible"))) return tip.classList.remove("on");
  const r = b.getBoundingClientRect();
  const n = playsOf(tiles[b.dataset.i].icon.name);
  tip.textContent = b.getAttribute("aria-label") + (n ? ` · ${words(n).toLowerCase()}` : "");
  tip.style.left = `${r.left + r.width / 2}px`;
  tip.style.top = `${r.bottom}px`;
  tip.classList.add("on");
};
for (const type of ["pointerover", "focusin"]) $("stage").addEventListener(type, (e) => { if (e.pointerType !== "touch") label(e); });
addEventListener("scroll", () => { tip.classList.remove("on"); if (mouse) swellSoon(); }, { passive: true });

// Arrow keys walk the grid.
$("stage").addEventListener("keydown", (e) => {
  const step = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key], from = document.activeElement;
  if (!step || !from.dataset.i) return;
  e.preventDefault();
  const shown = tiles.filter((t) => !t.button.hidden && !t.button.closest("[hidden]")), at = shown.findIndex((t) => t.button === from);
  let next = shown[at + step[0]];
  if (step[1]) {
    const r = from.getBoundingClientRect(), row = shown.map((t) => [t, t.button.getBoundingClientRect()]).filter(([, q]) => (q.top - r.top) * step[1] > 4);
    const edge = Math.min(...row.map(([, q]) => Math.abs(q.top - r.top)));
    next = row.filter(([, q]) => Math.abs(q.top - r.top) < edge + 4).sort((a, b) => Math.abs(a[1].left - r.left) - Math.abs(b[1].left - r.left))[0]?.[0];
  }
  next?.button.focus();
});

// ---- the chosen icon ----
const floor = dots($("dots")), line = new Line($("wave"), { width: 1.5 });
let mounted, seconds = 1, turn = 0;
const button = (value, text) => {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("role", "radio");
  b.dataset.value = value;
  b.setAttribute("aria-label", text);
  return b;
};
const showPlay = () => { if (state.motion) floor.ring(); if (state.sound) line.play(seconds); };
$("preview").addEventListener("click", () => { showPlay(); tally(state.icon.name); });
// How often the chosen icon has been played, by everyone. The number rolls up when it grows.
const plays = $("plays");
let last = "";
const showPlays = () => {
  const n = playsOf(state.icon.name);
  if (n === null) return;
  const same = last === state.icon.name, before = plays.textContent;
  last = state.icon.name;
  plays.hidden = false;
  plays.textContent = words(n);
  if (same && before !== plays.textContent && !calm.matches) plays.animate([{ transform: "translateY(7px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.3, 1.6, .5, 1)" });
};
onPlays(showPlays);
const playChosen = () => onSound(() => { mounted?.play(); showPlay(); });
async function drawLine() {
  if (!state.icon.svg) return; // still on its way
  const mine = ++turn, buffer = await renderSound(state.icon, { seconds: 2.4 });
  if (mine !== turn) return;
  const s = shape(buffer);
  seconds = s.seconds;
  line.set(s);
}
function drawChosen() {
  const { icon, style, color } = state;
  if (!icon.svg) return;
  mounted?.destroy();
  mounted = mount($("preview"), icon, { style, size: 148, color, bold: bold(icon), ...playing });
  $("preview").removeAttribute("title");
  $("preview").setAttribute("aria-label", `Play ${icon.label}`);
  $("name").textContent = icon.label;
  $("story").textContent = icon.story;
  const twin = inPack(icon.name);
  $("twin").hidden = !twin;
  if (twin) {
    $("twin").href = `/studio/kolibri/#${twin.icon.name}`;
    $("twin").firstElementChild.innerHTML = twin.icon.svg;
    $("twin").lastElementChild.textContent = twin.same ? "In the Kolibri pack" : `Kolibri pack: ${twin.icon.name}`;
  }
  showPlays();
}
function drawLooks() {
  if (!state.icon.svg) return;
  for (const b of $("looks").children) {
    b.firstElementChild.replaceChildren();
    mount(b.firstElementChild, state.icon, { style: b.dataset.value, size: 30, color: state.color, bold: bold(state.icon), sound: false });
    b.firstElementChild.removeAttribute("title");
  }
}
// The icon leaves its tile and lands on the stage.
function fly(from) {
  const to = mounted.svg, a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  if (calm.matches || !b.width || a.bottom < 0) return;
  to.animate([
    { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})` },
    { transform: "none" },
  ], { duration: 420, easing: "cubic-bezier(.2, .9, .25, 1.12)" });
}
const fillCode = () => codesFor(state.icon, { ...state, bold: bold(state.icon), tone: prefs.tone });
const mark = (name) => { for (const x of tiles) x.button.setAttribute("aria-pressed", String(x.icon.name === name)); };
const settle = chooser({ ready, put, stay: (t) => mark(t.icon.name) });
async function choose(t, { quiet = false } = {}) {
  mark(t.icon.name);
  if (!(await settle(t))) return false;
  if (quiet) return true;
  if (t.svg) fly(t.svg);
  showPlay();
  return true;
}
function put(t) {
  state.icon = t.icon;
  drawChosen();
  drawLooks();
  fillCode();
  drawLine();
  remember();
}
// The stage leans toward the pointer.
$("show").addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || calm.matches) return;
  const r = $("show").getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  floor.point([x, y]);
  $("preview").style.transform = `perspective(500px) rotateY(${((x / r.width - 0.5) * 26).toFixed(1)}deg) rotateX(${((0.5 - y / r.height) * 26).toFixed(1)}deg)`;
});
$("show").addEventListener("pointerleave", () => { floor.point(null); $("preview").style.transform = ""; });

// Glass takes a moment to get ready: do it while the page is idle, and start on the pictures when the
// pointer comes near the button.
(globalThis.requestIdleCallback ?? setTimeout)(() => warmUp().catch(() => { /* glassPicture falls back by itself */ }), { timeout: 4000 });
function foresee() {
  if (state.style === "glass") return;
  for (const t of near) if (t.svg && !t.button.hidden) glassPicture(t.icon, { ...state, svg: t.svg });
}

// ---- a new style or color runs through the grid from where it was chosen ----
function spread(from) {
  version++;
  dropWaiting();
  const o = from?.getBoundingClientRect(), queue = [];
  for (const t of near) {
    if (!t.svg || t.button.hidden) continue;
    const r = t.button.getBoundingClientRect();
    queue.push([o ? Math.hypot(r.left + r.width / 2 - o.left - o.width / 2, r.top + r.height / 2 - o.top) : 0, t]);
  }
  queue.sort((a, b) => a[0] - b[0]);
  for (const [, t] of queue) pictureOf(t); // asked for in the order they are shown
  if (calm.matches || !o) return queue.forEach(([, t]) => dress(t));
  const start = performance.now(), mine = version;
  const go = (now) => {
    if (mine !== version) return;
    while (queue.length && queue[0][0] < (now - start) * 1.5 && !pictureOf(queue[0][1])?.then) {
      const [, t] = queue.shift();
      dress(t);
      t.svg.animate([{ transform: "scale(.6)" }, { transform: "scale(1.16)", offset: 0.55 }, { transform: "none" }], { duration: 320, easing: "ease-out" });
    }
    if (queue.length) requestAnimationFrame(go);
  };
  requestAnimationFrame(go);
}

// ---- motion and sound, on or off, in the studio and in the code ----
function flip(key) {
  state[key] = !state[key];
  $(key).setAttribute("aria-checked", String(state[key]));
  $("show").classList.toggle("hushed", !state.sound);
  document.querySelector("#codes .codes").classList.toggle("silent", !state.sound);
  fillCode();
}
for (const key of ["motion", "sound"]) $(key).addEventListener("click", () => { flip(key); playChosen(); });

// ---- the dock ----
for (const style of STYLES) {
  const b = button(style, style);
  b.append(document.createElement("span"), Object.assign(document.createElement("small"), { textContent: style }));
  if (style === "glass") for (const type of ["pointerenter", "focus"]) b.addEventListener(type, foresee);
  $("looks").append(b);
}
for (const [key, name, value, paint] of COLORS) {
  const b = button(key, name);
  b.style.setProperty("--c0", paint ?? value);
  $("colors").append(b);
}
radios($("looks"), (v) => {
  state.style = v;
  drawChosen();
  fillCode();
  spread($("looks").querySelector(`[data-value=${v}]`));
  playChosen();
  remember();
})(state.style);
radios($("colors"), (v) => {
  const c = COLORS.find((x) => x[0] === v);
  state.color = c[2];
  $("dab").style.background = c[3] ?? c[2];
  drawChosen();
  drawLooks();
  fillCode();
  spread($("dab"));
})("own");
$("dab").style.background = COLORS[0][3];

async function drawTones() {
  const icon = state.icon;
  if (!icon.svg) return;
  for (const b of $("tone-pop").querySelectorAll("button")) {
    const s = shape(await renderSound(icon, { tone: b.dataset.value, seconds: 2.4 }));
    if (icon !== state.icon) return;
    b.querySelector("path").setAttribute("d", linePath(s, 160, 32));
  }
}
async function drawTone() {
  $("tone-name").textContent = PACKS[prefs.tone].label;
  $("tone-line").setAttribute("d", linePath(shape(await renderSound(await ready(tiles.find((t) => t.icon.name === "bell")), { seconds: 1.4 }), 96), 48, 24));
}
onTone(() => { if (!state.sound) flip("sound"); fillCode(); playChosen(); drawLine(); drawTone(); });

const trays = [["color-open", "color-pop"], ["tone-open", "tone-pop"]].map((p) => p.map($));
const open = (which) => {
  for (const [b, tray] of trays) {
    const on = b === which && tray.hidden;
    tray.hidden = !on;
    b.setAttribute("aria-expanded", String(on));
    if (on) {
      const r = b.getBoundingClientRect(), w = tray.offsetWidth; // keep it on the screen
      tray.style.left = `${Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2))}px`;
      tray.style.bottom = `${innerHeight - $("dock").getBoundingClientRect().top + 10}px`;
      tray.querySelector("[aria-checked=true]")?.focus({ preventScroll: true });
      if (tray.id === "tone-pop") drawTones();
    }
  }
};
for (const [b, tray] of trays) { document.body.append(tray); b.addEventListener("click", () => open(b)); }
addEventListener("pointerdown", (e) => { if (!e.target.closest(".tray, .pop")) open(null); });
addEventListener("keydown", (e) => {
  if (e.key === "Escape") { const was = trays.find(([, t]) => !t.hidden); open(null); was?.[0].focus(); }
  if (e.key === "/" && !/INPUT/.test(document.activeElement.tagName)) { e.preventDefault(); $("q").focus(); }
});

{ // size
  const knob = $("size"), track = $("track"), min = 24, max = 72;
  const set = (v) => {
    state.size = Math.max(min, Math.min(max, Math.round(v / 4) * 4));
    $("stage").style.setProperty("--size", `${state.size}px`);
    track.style.setProperty("--at", (state.size - min) / (max - min));
    knob.setAttribute("aria-valuenow", state.size);
    knob.setAttribute("aria-valuetext", `${state.size} pixels`);
    $("size-name").textContent = `${state.size} px`;
  };
  const done = () => { fillCode(); version++; dropWaiting(); for (const t of near) if (t.svg) dress(t); }; // line weight depends on size
  const follow = (e) => { const r = track.getBoundingClientRect(); set(min + ((e.clientX - r.left - 9) / (r.width - 18)) * (max - min)); };
  track.addEventListener("pointerdown", (e) => { track.setPointerCapture(e.pointerId); follow(e); track.addEventListener("pointermove", follow); });
  for (const type of ["pointerup", "pointercancel"]) track.addEventListener(type, () => { track.removeEventListener("pointermove", follow); done(); });
  knob.addEventListener("keydown", (e) => {
    const v = { ArrowRight: state.size + 4, ArrowUp: state.size + 4, ArrowLeft: state.size - 4, ArrowDown: state.size - 4, Home: min, End: max }[e.key];
    if (v !== undefined) { e.preventDefault(); set(v); done(); }
  });
  set(state.size);
}

$("any").addEventListener("click", () => {
  const shown = tiles.filter((t) => !t.button.hidden && !t.button.closest("[hidden]") && t.icon.name !== state.icon.name), t = shown[Math.floor(Math.random() * shown.length)];
  if (!t) return;
  t.button.scrollIntoView({ block: "center", behavior: "instant" });
  requestAnimationFrame(() => requestAnimationFrame(async () => { if (await choose(t)) onSound(() => mounted?.play()); }));
});

// ---- groups and search ----
const groupButtons = [...$("groups").querySelectorAll("button")], slide = $("groups").querySelector(".slide");
function markGroup() {
  const on = groupButtons.find((b) => b.dataset.group === state.group);
  for (const b of groupButtons) b.setAttribute("aria-pressed", String(b === on));
  slide.style.cssText = `width:${on.offsetWidth}px;height:${on.offsetHeight}px;transform:translate(${on.offsetLeft}px,${on.offsetTop}px)`;
  return on;
}
for (const b of groupButtons) b.addEventListener("click", () => {
  state.group = b.dataset.group;
  markGroup();
  filter();
  remember();
  scrollTo({ top: 0, behavior: "instant" });
});
// With simple icons only, a group without one has nothing to show: its button goes, the others count again.
function countGroups() {
  $("simple").setAttribute("aria-pressed", String(state.simple));
  for (const b of groupButtons) {
    const n = inGroup(b.dataset.group);
    b.hidden = !n;
    b.querySelector("span").textContent = n;
  }
}
countGroups();
$("simple").addEventListener("click", () => {
  state.simple = !state.simple;
  if (!state.icon.simple) { drawChosen(); drawLooks(); fillCode(); }
  version++;
  for (const t of near) if (t.svg) dress(t);
  if (!inGroup(state.group)) state.group = "";
  countGroups();
  markGroup();
  filter();
  remember();
});
const wave = underline($("under"));
let typed = 0;
$("q").addEventListener("input", () => {
  filter();
  // Typing plucks the line under the words, where the last letter is.
  const n = $("q").value.length, t = Math.min(0.9, 0.02 + n * 0.022);
  wave(t, n >= typed ? 9 : -7);
  typed = n;
  if (canRing()) new Voice(t * 1.2 - 0.6, undefined, undefined, 0.22).strike(0, 392 * 2 ** ((n % 11) / 5), 0.35, "string", { gain: 0.3, tick: 0.2 });
});
const clear = () => { $("q").value = ""; typed = 0; filter(); wave(0.95, 12); };
$("q").addEventListener("keydown", (e) => { if (e.key === "Escape") clear(); });
$("clear").addEventListener("click", () => { clear(); $("q").focus(); });

// ---- files for platforms without a browser ----
const save = (blob, name) => {
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
function wav(buffer, seconds) {
  const n = Math.min(buffer.length, Math.ceil(seconds * buffer.sampleRate)), v = new DataView(new ArrayBuffer(44 + n * 4)), put = (at, s) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)));
  put(0, "RIFF"); v.setUint32(4, 36 + n * 4, true); put(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
  v.setUint32(24, buffer.sampleRate, true); v.setUint32(28, buffer.sampleRate * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); put(36, "data"); v.setUint32(40, n * 4, true);
  const ch = [buffer.getChannelData(0), buffer.getChannelData(1)];
  for (let i = 0; i < n; i++) for (const c of [0, 1]) v.setInt16(44 + i * 4 + c * 2, Math.max(-1, Math.min(1, ch[c][i])) * 32767, true);
  return new Blob([v], { type: "audio/wav" });
}
// The color drawing, without the parts that only show while it moves.
const picture = (icon) => {
  const still = stillOf(icon, state.style, state.color); // a simple icon has its own picture for the styles of an app
  if (still) return new Blob([still], { type: "image/svg+xml" });
  const svg = new DOMParser().parseFromString(icon.svg, "image/svg+xml").documentElement;
  for (const el of svg.querySelectorAll('[opacity="0"]')) el.remove();
  for (const el of svg.querySelectorAll("*")) { el.removeAttribute("class"); el.removeAttribute("data-part"); }
  svg.setAttribute("width", 48);
  svg.setAttribute("height", 48);
  return new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" });
};
for (const b of document.querySelectorAll("[data-save]")) b.addEventListener("click", async () => {
  const { icon } = state;
  if (!icon.svg) return;
  if (b.dataset.save === "svg") return save(picture(icon), `${icon.name}.svg`);
  const take = await renderSound(icon, { seconds: 5 }); // longer than any icon; the silent end is cut off
  save(wav(take, shape(take).seconds + 0.1), `${icon.name}.wav`);
});

$("more").addEventListener("click", () => {
  const on = $("detail").classList.toggle("tall");
  $("more").setAttribute("aria-expanded", String(on));
  $("more").textContent = on ? "Close" : "Code";
});

// ---- start ----
glass($("dock"), { bend: 40, depth: 26 });
filter();
choose(tiles.find((t) => t.icon.name === state.icon.name), { quiet: true });
drawTone().catch(() => {});
const start = markGroup();
$("groups").scrollTo({ top: start.offsetTop - 160, left: start.offsetLeft - 40 });
document.fonts?.ready.then(markGroup);
new ResizeObserver(markGroup).observe($("groups"));
