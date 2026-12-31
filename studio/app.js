import { trigger, reducedMotion, stopAllSounds } from "./player.js";
import { STYLES, prepare, applyVariant } from "./variants.js";
import { PACKS, setPack } from "./audio.js";
import { wordsOf, matches } from "./aliases.js";
const $ = (id) => document.getElementById(id);
// One request for every icon when `kerincing serve` bundles them; one module per icon otherwise.
let iconSource = "bundle";
const { all: icons } = await (new URLSearchParams(location.search).has("files") ? Promise.reject() : import("./icons/bundle.js")).catch((e) => {
  // Not served by `kerincing serve`, or an icon file the bundler rejects: the error says which.
  if (e) console.warn("kerincing: icon bundle unavailable, loading one file per icon.", e);
  iconSource = "files";
  return import("./icons/index.js");
});
const T0 = Math.round(performance.now()); // ?perf: time spent loading modules

// Everything the sidebar controls. Kept in the URL hash so a look can be shared.
const LOOKS = [
  ["own", "Own colors", "conic-gradient(#e5484d, #f76b15, #c98b00, #1f9d55, #2f6feb, #8e4ec6, #d6409f, #e5484d)"],
  ["#1f2328", "Ink"], ["#e5484d", "Red"], ["#f76b15", "Orange"], ["#c98b00", "Amber"],
  ["#1f9d55", "Green"], ["#2f6feb", "Blue"], ["#8e4ec6", "Purple"], ["#d6409f", "Pink"],
];
const SIZES = [16, 20, 24, 32, 40, 48, 64];
const state = { style: "fun", look: "own", size: 48, pack: "crisp", theme: "system", magnify: false, reduce: reducedMotion.matches, group: "All", q: "" };
try { Object.assign(state, JSON.parse(decodeURIComponent(location.hash.slice(1)) || "{}")); } catch {}
const save = () => history.replaceState(null, "", `#${encodeURIComponent(JSON.stringify({ style: state.style, look: state.look, size: state.size, pack: state.pack, theme: state.theme, magnify: state.magnify }))}`);

const iconOf = new WeakMap(); // svg -> icon
const lookColor = () => (state.look === "own" ? undefined : state.look);
const sample = icons.find((i) => i.name === "laptop") ?? icons[0];

function play(el, icon) {
  trigger(el.querySelector("svg"), icon, { sound: state.pack !== "off", reduced: state.reduce });
}

// Mouse plays on pointerdown, so it feels instant. Touch, pen and keyboard
// play on click: on touch, pointerdown may still turn into a scroll, and
// browsers only allow audio to start from a click/tap that completes.
function bind(el, icon) {
  let lastType = "";
  el.addEventListener("pointerdown", (e) => {
    lastType = e.pointerType;
    if (e.pointerType === "mouse" && e.button === 0) play(el, icon);
  });
  el.addEventListener("click", (e) => {
    if (e.detail === 0 || lastType !== "mouse") play(el, icon);
    lastType = "";
  });
}

// ---- style picker: each button shows the sample icon in that style ----
for (const st of STYLES) {
  const b = document.createElement("button");
  b.dataset.style = st;
  b.innerHTML = `${sample.svg}<span>${st[0].toUpperCase() + st.slice(1)}</span>`;
  b.onclick = () => { state.style = st; restyle(); };
  $("styles").append(b);
  prepare(b.querySelector("svg"));
}

// ---- look: one color for every icon, or each icon's own ----
for (const [val, name, bg] of LOOKS) {
  const b = document.createElement("button");
  b.dataset.look = val;
  b.title = name;
  b.setAttribute("aria-label", name);
  b.style.setProperty("--sw", bg ?? val);
  b.onclick = () => { state.look = val; restyle(); };
  $("swatches").append(b);
}

// ---- size ----
const step = (d) => {
  const i = SIZES.indexOf(state.size);
  state.size = SIZES[Math.max(0, Math.min(SIZES.length - 1, (i < 0 ? 3 : i) + d))];
  restyle();
};
$("smaller").onclick = () => step(-1);
$("bigger").onclick = () => step(1);

// ---- sound pack: click cycles through the packs, then off ----
const packNames = [...Object.keys(PACKS), "off"];
$("pack").onclick = () => {
  state.pack = packNames[(packNames.indexOf(state.pack) + 1) % packNames.length];
  if (state.pack === "off") stopAllSounds();
  else setPack(state.pack);
  restyle();
};

// ---- theme: system follows the OS; light and dark override it ----
const THEMES = ["system", "light", "dark"];
$("theme").onclick = () => {
  state.theme = THEMES[(THEMES.indexOf(state.theme) + 1) % THEMES.length];
  restyle();
};

$("reduce").checked = state.reduce;
$("reduce").onchange = (e) => (state.reduce = e.target.checked);
reducedMotion.addEventListener("change", (e) => ($("reduce").checked = state.reduce = e.matches));
$("magnify").checked = state.magnify;
$("magnify").onchange = (e) => { state.magnify = e.target.checked; if (!state.magnify) clearMag(); save(); };

// ---- groups and tiles ----
const ORDER = ["Basics", "Basic arrows", "Basic shapes", "Basic circles", "Basic squares", "Basic numbers", "Basic badges", "Basic documents", "Basic places & time", "Basic shopping", "Basic devices", "Basic tools", "Basic messages", "Signs on a circle", "Signs on a square", "Things on a circle", "Things on a square", "Dashed signs", "Hexagon & road signs", "Arrow ways", "Arrows & boxes", "Page layouts", "Align & justify", "Borders & spacing", "Punctuation", "Small letters", "Greek & logic", "Numbers & rings", "Keyboard keys", "Round messages", "Interface", "Users", "User roles", "Folders", "Folder types", "File actions", "File types & states", "Mail", "Mail actions", "Messages", "Message actions", "Alerts & status", "Reminders", "Cloud & servers", "Cloud actions", "Databases", "Code & git", "Build & deploy", "Browser & web", "World & web", "Layout", "Form controls", "Cursors & actions", "Chevrons & corners", "Text format", "Access", "Charts", "Plans & scans", "AI & hardware", "Room", "Front desk", "Housekeeping", "Payments", "Card & cash", "Food & drink", "Spa & wellness", "Travel", "Flights & bags", "Stays", "Trips", "Sights", "Street", "Transport", "Rides", "Weather & nature", "Office & tech", "Leisure", "Celebration", "Arrows & navigation", "Editing & text", "Find & link", "Media controls", "Photo & film actions", "Sound actions", "Files & documents", "Reading & notes", "Lists & layers", "Communication", "Calls & robots", "Devices", "Screens", "Hardware", "Gear & gadgets", "Lab & physics", "Desk & paper", "Security", "Locks & keys", "Time", "Clocks & alarms", "Plans on the calendar", "Half hours", "Calendar days", "Days & months", "Maps & places", "Places on the map", "Buildings", "Home actions", "Vehicles", "Airport", "Hotel room", "Concierge", "Restaurant & bar", "Food", "Fruits & vegetables", "Kitchen", "Kitchen things", "More food", "Fruit basket", "Snacks & sweets", "Drinks", "Shopping", "Cart & bag", "Tickets & parcels", "Health", "Sports", "Games & toys", "Play & wonders", "Music", "Animals", "More animals", "Pets & farm", "Garden", "Home & furniture", "Home things", "Everyday things", "Tools", "Clothing", "Wear & sew", "Jewelry & extras", "Beauty", "Education", "Science & space", "Energy & eco", "Business", "Work & school", "Goals & flags", "Reactions", "Holidays", "Indonesia", "Weather 2", "Outdoors", "Outdoors & workshop", "Entertainment", "Family & baby", "Status & controls", "Everyday actions", "Smart home", "Finance", "Wellness", "Travel 2", "Cleaning"];
const groups = [...new Set(icons.map((i) => i.group ?? "Other"))]
  .sort((a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99));
const gridFor = {};
for (const g of groups) {
  const sec = document.createElement("section");
  sec.className = "group";
  sec.innerHTML = `<h2>${g}<small>${icons.filter((i) => (i.group ?? "Other") === g).length}</small></h2><div class="grid"></div>`;
  $("stage").append(sec);
  gridFor[g] = sec.querySelector(".grid");
}
for (const g of ["All", ...groups]) {
  const c = document.createElement("button");
  c.dataset.g = g;
  c.textContent = g === "All" ? `All ${icons.length}` : g;
  c.onclick = () => { state.group = g; applyFilter(); };
  $("groups").append(c);
}
for (const icon of icons) {
  const b = document.createElement("button");
  b.className = "tile";
  b.innerHTML = `<span class="mag">${icon.svg}</span><span class="tip">${icon.label}</span>`;
  b.setAttribute("aria-label", `${icon.label}: ${icon.story}`);
  bind(b, icon);
  gridFor[icon.group ?? "Other"].append(b);
  const svg = b.querySelector("svg");
  prepare(svg);
  iconOf.set(svg, icon);
}

function applyFilter() {
  for (const b of document.querySelectorAll("#stage .tile")) {
    const i = iconOf.get(b.querySelector("svg"));
    b.hidden = !((state.group === "All" || (i.group ?? "Other") === state.group) &&
      matches(wordsOf(i), state.q));
  }
  for (const sec of document.querySelectorAll("#stage .group")) sec.hidden = !sec.querySelector(".tile:not([hidden])");
  for (const c of $("groups").children) c.setAttribute("aria-pressed", String(c.dataset.g === state.group));
}
$("q").oninput = (e) => { state.q = e.target.value.trim().toLowerCase(); applyFilter(); };

// Apply style, look and size to every icon on the page.
function restyle() {
  const color = lookColor();
  const stage = $("stage");
  stage.dataset.style = state.style;
  stage.style.setProperty("--icon-size", `${state.size}px`);
  stage.style.setProperty("--tile-size", `${Math.max(76, state.size + 52)}px`);
  for (const svg of stage.querySelectorAll(".tile svg")) applyVariant(svg, state.style, iconOf.get(svg), { size: state.size, color });
  for (const b of $("styles").children) {
    applyVariant(b.querySelector("svg"), b.dataset.style, sample, { size: 30, color: color ?? sample.color });
    b.setAttribute("aria-pressed", String(b.dataset.style === state.style));
  }
  for (const b of $("swatches").children) b.setAttribute("aria-pressed", String(b.dataset.look === state.look));
  $("lookName").textContent = state.style[0].toUpperCase() + state.style.slice(1);
  $("size").innerHTML = `${state.size}<small>px</small>`;
  $("pack").textContent = state.pack === "off" ? "Off" : PACKS[state.pack].label;
  if (state.theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = state.theme;
  $("theme").textContent = state.theme[0].toUpperCase() + state.theme.slice(1);
  save();
}

// ---- magnify: icons near the pointer grow, like a dock ----
const clearMag = () => document.querySelectorAll("#stage .mag").forEach((m) => m.style.removeProperty("--m"));
let raf = 0;
$("stage").addEventListener("pointermove", (e) => {
  if (!state.magnify || e.pointerType !== "mouse" || raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    for (const m of document.querySelectorAll("#stage .tile:not([hidden]) .mag")) {
      const r = m.parentElement.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const k = Math.max(0, 1 - d / (r.width * 1.8));
      m.style.setProperty("--m", (1 + 0.7 * k * k).toFixed(3));
    }
  });
});
$("stage").addEventListener("pointerleave", clearMag);

if (state.pack !== "off") setPack(state.pack);
restyle();
applyFilter();

// Review aid: ?freeze=400 plays every icon silently and pauses at 400 ms.
const q = new URLSearchParams(location.search);
if (q.has("freeze")) {
  const t = Number(q.get("freeze")) || 0;
  for (const svg of document.querySelectorAll("#stage .tile svg")) {
    trigger(svg, iconOf.get(svg), { sound: false, reduced: false });
    for (const a of svg.getAnimations({ subtree: true })) { a.pause(); a.currentTime = t; }
  }
}

// ?perf: log how long the studio took to build, for the load-speed check.
if (new URLSearchParams(location.search).has("perf")) requestAnimationFrame(() => setTimeout(() => console.log(`kerincing-perf from=${iconSource} modules=${T0}ms ready=${Math.round(performance.now())}ms tiles=${document.querySelectorAll("#stage .tile").length}`)));
