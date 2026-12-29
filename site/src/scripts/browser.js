// The icon browser. Every icon gets its button at once, so the layout and search are exact;
// the drawing goes in only when the button comes near the screen.
import { stopAllSounds } from "../../../studio/player.js";
import { PACKS, setPack } from "../../../studio/audio.js";
import { mount } from "../../../studio/mount.js";
import { STYLES, applyVariant } from "../../../studio/variants.js";
import { all } from "../../../studio/icons/index.js";

const $ = (id) => document.getElementById(id);
const COLORS = [
  ["Own colors", undefined, "conic-gradient(#e5484d, #f7a516, #1f9d55, #2f6feb, #8e4ec6, #e5484d)"],
  ["Ink", "#1b2340"], ["Red", "#e5484d"], ["Orange", "#f76b15"], ["Green", "#1f9d55"], ["Blue", "#2f6feb"], ["Purple", "#8e4ec6"],
];
const url = new URL(location.href);
const state = {
  style: STYLES.includes(url.searchParams.get("style")) ? url.searchParams.get("style") : "fun",
  size: 40, color: undefined, pack: "crisp", group: "",
  icon: all.find((i) => i.name === url.searchParams.get("icon")) ?? all.find((i) => i.name === "bell") ?? all[0],
};
const sound = () => state.pack !== "off";
const options = (select, list, value) => {
  for (const [v, label] of list) select.add(new Option(label, v, false, String(v) === String(value)));
};
const press = (list, on) => { for (const b of list) b.setAttribute("aria-pressed", String(b === on)); };
// The icon and style live in the address, so a link opens on the same one.
const remember = () => {
  url.searchParams.set("icon", state.icon.name);
  url.searchParams.set("style", state.style);
  history.replaceState(null, "", url);
};

// ---- the grid ----
const tiles = [];
const near = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    near.unobserve(e.target);
    const t = tiles[e.target.dataset.i];
    t.svg = mount(t.button, t.icon, { style: state.style, size: state.size, color: state.color, sound }).svg;
  }
}, { rootMargin: "500px" });

const sections = [...new Set(all.map((i) => i.group))].sort((a, b) => a.localeCompare(b)).map((group) => {
  const el = document.createElement("section");
  el.className = "set";
  const h = document.createElement("h2");
  h.textContent = group;
  const grid = document.createElement("div");
  grid.className = "grid";
  el.append(h, grid);
  const own = all.filter((i) => i.group === group).map((icon) => {
    const button = document.createElement("button");
    button.dataset.i = tiles.length;
    button.setAttribute("aria-label", icon.label);
    button.setAttribute("aria-pressed", String(icon === state.icon));
    button.title = icon.label;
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
$("stage").setAttribute("aria-busy", "false");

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
}

// ---- the chosen icon ----
let preview;
const looks = STYLES.map((style) => {
  const button = document.createElement("button");
  button.append(document.createElement("span"), style);
  button.onclick = () => setStyle(style);
  $("looks").append(button);
  return { style, button };
});
function drawChosen() {
  const { icon, style, color } = state;
  // Fresh elements each time: mount() adds its listeners to the element.
  const el = $("preview").cloneNode(false);
  el.setAttribute("aria-label", `Play ${icon.label}`);
  el.title = "";
  $("preview").replaceWith(el);
  preview = mount(el, icon, { style, size: 128, color, sound });
  $("name").textContent = icon.label;
  $("story").textContent = icon.story;
  $("cmd").textContent = `npx kerincing add ${icon.name}`;
  for (const l of looks) {
    const holder = document.createElement("span");
    holder.setAttribute("aria-hidden", "true");
    l.button.firstElementChild.replaceWith(holder);
    mount(holder, icon, { style: l.style, size: 32, color, sound: false });
    l.button.setAttribute("aria-pressed", String(l.style === style));
  }
}
function choose(t) {
  state.icon = t.icon;
  press(tiles.map((x) => x.button), t.button);
  drawChosen();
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
function setStyle(style) {
  state.style = style;
  restyle();
  drawChosen();
  preview.play();
  remember();
}
options($("size"), [24, 32, 40, 48, 64].map((n) => [n, `${n} px`]), state.size);
options($("pack"), [...Object.entries(PACKS).map(([k, p]) => [k, p.label]), ["off", "Off"]], state.pack);
$("size").onchange = (e) => { state.size = Number(e.target.value); restyle(); };
$("pack").onchange = (e) => {
  state.pack = e.target.value;
  if (!sound()) return stopAllSounds();
  setPack(state.pack);
  preview.play();
};
const swatches = COLORS.map(([name, value, paint]) => {
  const b = document.createElement("button");
  b.title = name;
  b.setAttribute("aria-label", name);
  b.setAttribute("aria-pressed", String(!value));
  b.style.setProperty("--c0", paint ?? value);
  b.onclick = () => { state.color = value; press(swatches, b); restyle(); drawChosen(); };
  $("colors").append(b);
  return b;
});
const groupButtons = [...$("groups").children];
for (const b of groupButtons) {
  b.onclick = () => {
    state.group = b.dataset.group;
    press(groupButtons, b);
    filter();
    // Filtering shortens the page: go back to the start of the browser if it was scrolled past.
    if ($("icons").getBoundingClientRect().top < 0) $("icons").scrollIntoView({ behavior: "instant" });
  };
}
$("q").oninput = filter;

setPack(state.pack);
restyle();
drawChosen();

// On a phone the chosen icon is a strip at the bottom: show it only while the browser is on screen.
new IntersectionObserver(([e]) => $("detail").classList.toggle("on", e.isIntersecting), { rootMargin: "-45% 0px -45% 0px" }).observe($("icons"));

// Copy buttons: each copies the <code> next to it.
for (const b of document.querySelectorAll("[data-copy]")) {
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.previousElementSibling.textContent);
      b.textContent = "Copied";
    } catch {
      b.textContent = "Select it";
    }
    setTimeout(() => (b.textContent = "Copy"), 1500);
  });
}
