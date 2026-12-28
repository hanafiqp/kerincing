import { animate, reducedMotionQuery } from "./motion.js";
import { play, packs } from "./sound.js";

const data = await (await fetch("../dist/icons.json")).json();
const $ = (id) => document.getElementById(id);

const state = {
  style: localGet("style") ?? "solid",
  pack: localGet("pack") ?? "felt",
  sound: true,
  reduce: reducedMotionQuery.matches,
};
$("reduce").checked = state.reduce;

// Each inline copy needs its own mask/gradient ids.
let copy = 0;
function svgFor(icon, style) {
  copy++;
  const prefix = `k-${icon.name}-${style}`;
  return icon.svg[style].replaceAll(prefix, `${prefix}-${copy}`);
}

function trigger(el, icon) {
  const svg = el.querySelector("svg");
  const r = svg.getBoundingClientRect();
  const basePan = ((r.left + r.width / 2) / window.innerWidth) * 2 - 1;
  const snd = state.sound ? play(icon.sound, { pan: basePan, pack: state.pack }) : null;
  animate(svg, icon.motion, icon.pivot, {
    reduced: state.reduce,
    // 1 svg unit ≈ 2px on screen; move the sound with the icon.
    onFrame: ({ x }) => snd?.setPan(basePan + (x * r.width) / 24 / (window.innerWidth / 2)),
  });
}

function renderStyles() {
  $("styles").innerHTML = "";
  for (const st of data.styles) {
    const b = document.createElement("button");
    b.textContent = st;
    b.setAttribute("aria-pressed", String(st === state.style));
    b.onclick = () => {
      state.style = st;
      localSet("style", st);
      renderStyles();
      renderGrid();
    };
    $("styles").append(b);
  }
}

function renderGrid() {
  $("grid").innerHTML = "";
  for (const icon of data.icons) {
    const b = document.createElement("button");
    b.className = "tile";
    b.style.setProperty("--c", icon.color);
    b.innerHTML = `${svgFor(icon, state.style)}<span>${icon.name}</span>`;
    b.setAttribute("aria-label", `${icon.name}, ${icon.motion}, ${icon.sound}`);
    b.onclick = () => trigger(b, icon);
    $("grid").append(b);
  }
}

function renderMatrix() {
  const head = `<tr><th>icon</th>${data.styles.map((s) => `<th>${s}</th>`).join("")}</tr>`;
  $("matrix").innerHTML = head;
  for (const icon of data.icons) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${icon.name}</td>`;
    for (const st of data.styles) {
      const td = document.createElement("td");
      const b = document.createElement("button");
      b.className = "cell";
      b.style.setProperty("--c", icon.color);
      b.innerHTML = svgFor(icon, st);
      b.setAttribute("aria-label", `${icon.name} ${st}`);
      b.onclick = () => trigger(b, icon);
      td.append(b);
      tr.append(td);
    }
    $("matrix").append(tr);
  }
}

for (const [key, p] of Object.entries(packs)) {
  $("pack").add(new Option(p.label, key, false, key === state.pack));
}
$("pack").onchange = (e) => {
  state.pack = e.target.value;
  localSet("pack", state.pack);
};
$("sound").onchange = (e) => (state.sound = e.target.checked);
$("reduce").onchange = (e) => (state.reduce = e.target.checked);
// Follow the system setting if it changes while the page is open.
reducedMotionQuery.addEventListener("change", (e) => {
  state.reduce = e.matches;
  $("reduce").checked = e.matches;
});

renderStyles();
renderGrid();
renderMatrix();

function localGet(k) {
  try { return localStorage.getItem(`kerincing.${k}`); } catch { return null; }
}
function localSet(k, v) {
  try { localStorage.setItem(`kerincing.${k}`, v); } catch {}
}
