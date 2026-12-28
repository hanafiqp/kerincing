import { trigger, reducedMotion, stopAllSounds } from "./player.js";
import { all as icons } from "./icons/index.js";
const $ = (id) => document.getElementById(id);
const state = { sound: true, reduce: reducedMotion.matches };
$("reduce").checked = state.reduce;
$("sound").onchange = (e) => {
  state.sound = e.target.checked;
  if (!state.sound) stopAllSounds();
};
$("reduce").onchange = (e) => (state.reduce = e.target.checked);
reducedMotion.addEventListener("change", (e) => ($("reduce").checked = state.reduce = e.matches));

function play(el, icon) {
  const svg = el.querySelector("svg");
  const r = svg.getBoundingClientRect();
  const pan = innerWidth ? ((r.left + r.width / 2) / innerWidth) * 1.6 - 0.8 : 0;
  trigger(svg, icon, { pan, sound: state.sound, reduced: state.reduce });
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

for (const icon of icons) {
  const b = document.createElement("button");
  b.className = "tile";
  b.style.setProperty("--c", icon.color);
  b.innerHTML = `<div class="well">${icon.svg}</div><div class="meta"><b>${icon.label}</b><span>${icon.story}</span>${icon.motion ? `<i>${icon.motion.map((m) => m.verb).join(" + ")}</i>` : "<i class=hero>bespoke</i>"}</div>`;
  b.setAttribute("aria-label", `${icon.label}: ${icon.story}`);
  bind(b, icon);
  $("stage").append(b);
}

for (const px of [24, 32, 48]) {
  const row = document.createElement("div");
  row.className = "row";
  row.innerHTML = `<span class="px">${px}px</span>`;
  for (const icon of icons) {
    const b = document.createElement("button");
    b.className = "mini";
    b.style.setProperty("--c", icon.color);
    b.innerHTML = icon.svg.replace("<svg ", `<svg width="${px}" height="${px}" `);
    b.setAttribute("aria-label", icon.label);
    bind(b, icon);
    row.append(b);
  }
  $("sizes").append(row);
}

// Review aid: ?freeze=400 plays every icon silently and pauses at 400 ms,
// so a single frame of each motion can be inspected.
const freeze = Number(new URLSearchParams(location.search).get("freeze"));
if (freeze >= 0 && location.search.includes("freeze")) {
  for (const svg of document.querySelectorAll("#stage svg")) {
    const icon = icons.find((i) => svg.closest(".tile").getAttribute("aria-label").startsWith(i.label));
    trigger(svg, icon, { sound: false, reduced: false });
    for (const a of svg.getAnimations({ subtree: true })) {
      a.pause();
      a.currentTime = freeze;
    }
  }
}
