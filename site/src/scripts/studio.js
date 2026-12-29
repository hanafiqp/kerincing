// The studio. Every icon gets its button at once, so the layout and search are exact;
// the drawing goes in only when the button comes near the screen.
import { mount } from "../../../studio/mount.js";
import { renderSound } from "../../../studio/player.js";
import { STYLES, applyVariant } from "../../../studio/variants.js";
import { all } from "../../../studio/icons/index.js";
import { sound, onTone, radios, moveOnHover } from "./shared.js";
import { wavePath } from "./wave.js";

const $ = (id) => document.getElementById(id);
const COLORS = [
  ["own", "The icon's own colors", undefined, "conic-gradient(#e5484d, #f7a516, #1f9d55, #2f6feb, #8e4ec6, #e5484d)"],
  ["ink", "Ink", "#1b2340"], ["red", "Red", "#e5484d"], ["orange", "Orange", "#f76b15"], ["green", "Green", "#1f9d55"], ["blue", "Blue", "#2f6feb"], ["purple", "Purple", "#8e4ec6"],
];
const url = new URL(location.href), asked = (k, list, or) => (list.includes(url.searchParams.get(k)) ? url.searchParams.get(k) : or);
const groups = [...new Set(all.map((i) => i.group))].sort((a, b) => a.localeCompare(b));
const state = { size: 40, color: undefined, style: asked("style", STYLES, "fun"), group: asked("group", groups, "") };
state.icon = all.find((i) => i.name === url.searchParams.get("icon")) ?? all.find((i) => (state.group ? i.group === state.group : i.name === "kerincing")) ?? all[0];

// The icon, style and group live in the address, so a link opens on the same view.
function remember() {
  url.searchParams.set("icon", state.icon.name);
  url.searchParams.set("style", state.style);
  if (state.group) url.searchParams.set("group", state.group);
  else url.searchParams.delete("group");
  history.replaceState(null, "", url);
}
const press = (list, on) => { for (const b of list) b.setAttribute("aria-pressed", String(b === on)); };

// ---- the grid ----
const tiles = [];
const near = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    near.unobserve(e.target);
    const t = tiles[e.target.dataset.i];
    t.svg = mount(t.button, t.icon, { style: state.style, size: state.size, color: state.color, sound }).svg;
    t.button.removeAttribute("title"); // the name shows in our own label below
    moveOnHover(t.button, t.svg, t.icon);
  }
}, { rootMargin: "500px" });

const sections = groups.map((group) => {
  const el = document.createElement("section"), h = document.createElement("h2"), grid = document.createElement("div");
  el.className = "set";
  h.textContent = group;
  grid.className = "grid";
  el.append(h, grid);
  const own = all.filter((i) => i.group === group).map((icon) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.i = tiles.length;
    button.setAttribute("aria-label", icon.label);
    button.setAttribute("aria-pressed", String(icon === state.icon));
    grid.append(button);
    const t = { icon, button, words: `${icon.name} ${icon.label} ${icon.group} ${icon.story}`.toLowerCase() };
    button.addEventListener("click", () => choose(t));
    tiles.push(t);
    near.observe(button);
    return t;
  });
  $("stage").append(el);
  return { el, group, own };
});

function filter() {
  const words = $("q").value.toLowerCase().split(/\s+/).filter(Boolean);
  let any = false;
  for (const s of sections) {
    let shown = 0;
    for (const t of s.own) {
      const ok = (!state.group || s.group === state.group) && words.every((w) => t.words.includes(w));
      t.button.hidden = !ok;
      if (ok) shown++;
    }
    s.el.hidden = !shown;
    any ||= shown > 0;
  }
  $("empty").hidden = any;
  $("clear").hidden = !$("q").value;
}

// One name label for the whole grid, over the tile under the mouse or the keyboard.
const tip = $("tip");
const label = (e) => {
  const b = e.target.closest?.(".grid button");
  if (!b || (e.type === "focusin" && !b.matches(":focus-visible"))) return tip.classList.remove("on");
  const r = b.getBoundingClientRect();
  tip.textContent = b.getAttribute("aria-label");
  tip.style.left = `${r.left + r.width / 2}px`;
  tip.style.top = `${r.bottom}px`;
  tip.classList.add("on");
};
for (const type of ["pointerover", "focusin"]) $("stage").addEventListener(type, (e) => { if (e.pointerType !== "touch") label(e); });
$("stage").addEventListener("pointerleave", () => tip.classList.remove("on"));
addEventListener("scroll", () => tip.classList.remove("on"), { passive: true });

// ---- the chosen icon ----
let preview, turn = 0;
const button = (value, text) => {
  const b = document.createElement("button");
  b.type = "button";
  b.setAttribute("role", "radio");
  b.dataset.value = value;
  if (text) b.setAttribute("aria-label", text);
  return b;
};
for (const style of STYLES) {
  const b = button(style);
  b.append(document.createElement("span"), style);
  $("looks").append(b);
}
for (const [key, name, value, paint] of COLORS) {
  const b = button(key, name);
  b.style.setProperty("--c0", paint ?? value);
  $("colors").append(b);
}
async function drawWave() {
  const mine = ++turn, buffer = await renderSound(state.icon, { seconds: 1.4 });
  if (mine === turn) $("wave").firstElementChild.setAttribute("d", wavePath(buffer, 320, 44));
}
function drawChosen() {
  const { icon, style, color } = state;
  const el = $("preview").cloneNode(false); // fresh each time: mount() adds its listeners to the element
  el.setAttribute("aria-label", `Play ${icon.label}`);
  $("preview").replaceWith(el);
  preview = mount(el, icon, { style, size: 120, color, sound });
  el.removeAttribute("title");
  $("name").textContent = icon.label;
  $("story").textContent = icon.story;
  $("cmd").textContent = `npx kerincing add ${icon.name}`;
  for (const b of $("looks").children) {
    const holder = document.createElement("span");
    holder.setAttribute("aria-hidden", "true");
    b.firstElementChild.replaceWith(holder);
    mount(holder, icon, { style: b.dataset.value, size: 32, color, sound: false });
    holder.removeAttribute("title");
  }
}
function choose(t) {
  state.icon = t.icon;
  press(tiles.map((x) => x.button), t.button);
  drawChosen();
  drawWave();
  remember();
}

// ---- controls ----
function restyle() {
  $("stage").style.setProperty("--size", `${state.size}px`);
  for (const t of tiles) {
    if (!t.svg) continue;
    applyVariant(t.svg, state.style, t.icon, { size: state.size, color: state.color });
    t.svg.style.width = t.svg.style.height = `${state.size}px`;
  }
}
const redraw = () => { restyle(); drawChosen(); remember(); };
radios($("sizes"), (v) => { state.size = Number(v); restyle(); })(state.size);
radios($("looks"), (v) => { state.style = v; redraw(); preview.play(); })(state.style);
radios($("colors"), (v) => { state.color = COLORS.find((c) => c[0] === v)[2]; redraw(); })("own");
onTone(() => { preview.play(); drawWave(); });

const groupButtons = [...$("groups").children];
for (const b of groupButtons) b.addEventListener("click", () => {
  state.group = b.dataset.group;
  press(groupButtons, b);
  filter();
  remember();
  scrollTo({ top: 0, behavior: "instant" });
});
$("q").addEventListener("input", filter);
$("q").addEventListener("keydown", (e) => { if (e.key === "Escape") { $("q").value = ""; filter(); } });
$("clear").addEventListener("click", () => { $("q").value = ""; filter(); $("q").focus(); });

const start = groupButtons.find((b) => b.dataset.group === state.group);
press(groupButtons, start);
start.parentElement.scrollTo({ top: start.offsetTop - 120, left: start.offsetLeft - 40 });
filter();
restyle();
drawChosen();
drawWave();
