import { trigger } from "./player.js";
import { checkIcon } from "./verbs.js";
import { STYLES, prepare, applyVariant } from "./variants.js";
import { all as everything } from "./icons/index.js";

// ?only=wallet,phone shows just those icons.
const only = new URLSearchParams(location.search).get("only");
const all = only ? everything.filter((i) => only.split(",").includes(i.name)) : everything;

const q = new URLSearchParams(location.search);
// ?style=glass shows the filmstrip in that style; ?mode=styles shows every style side by side.
const style = q.get("style") ?? "solid";
const stylesMode = q.get("mode") === "styles";
// ?mode=sizes shows each icon at real UI sizes, solid and outline, to catch detail that turns to mush.
const sizesMode = q.get("mode") === "sizes";
const SIZES = [["solid", 16], ["solid", 24], ["solid", 32], ["outline", 16], ["outline", 24], ["outline", 32]];
const FRAMES = [0, 120, 250, 400, 600, 900, 1300];
const COLS = sizesMode ? SIZES : stylesMode ? STYLES : FRAMES;
const still = stylesMode || sizesMode;
const table = document.getElementById("sheet");
table.innerHTML = `<tr><th>icon</th>${COLS.map((t) => `<th>${sizesMode ? `${t[0]} ${t[1]}` : stylesMode ? t : `${t} ms`}</th>`).join("")}<th>play</th></tr>`;

const nav = document.getElementById("nav");
nav.innerHTML = [`<a href="?mode=styles${only ? `&only=${only}` : ""}" ${stylesMode ? 'aria-current="page"' : ""}>all styles</a>`,
  `<a href="?mode=sizes${only ? `&only=${only}` : ""}" ${sizesMode ? 'aria-current="page"' : ""}>real sizes</a>`,
  ...STYLES.map((st) => `<a href="?style=${st}${only ? `&only=${only}` : ""}" ${!still && st === style ? 'aria-current="page"' : ""}>${st}</a>`)].join("");

let problems = 0;
for (const icon of all) {
  const tr = document.createElement("tr");
  const name = document.createElement("td");
  name.className = "name";
  tr.append(name);

  for (const t of COLS) {
    const td = document.createElement("td");
    td.innerHTML = icon.svg;
    tr.append(td);
  }
  const playTd = document.createElement("td");
  const btn = document.createElement("button");
  btn.className = "play";
  btn.innerHTML = icon.svg;
  btn.setAttribute("aria-label", `Play ${icon.label}`);
  btn.onclick = () => trigger(btn.querySelector("svg"), icon);
  playTd.append(btn);
  tr.append(playTd);
  table.append(tr);

  const cells = [...tr.querySelectorAll("td:not(.name):not(:last-child) svg")];
  cells.forEach((svg, i) => {
    prepare(svg);
    if (sizesMode) {
      const [st, px] = SIZES[i];
      svg.style.width = svg.style.height = `${px}px`;
      svg.setAttribute("data-size", px);
      applyVariant(svg, st, icon);
    } else applyVariant(svg, stylesMode ? STYLES[i] : style, icon);
  });
  prepare(btn.querySelector("svg"));
  applyVariant(btn.querySelector("svg"), stylesMode ? "solid" : style, icon);

  // Freeze each frame at its moment, silently.
  if (!still) cells.forEach((svg, i) => {
    trigger(svg, icon, { sound: false, reduced: false });
    for (const a of svg.getAnimations({ subtree: true })) {
      a.pause();
      a.currentTime = FRAMES[i];
    }
  });

  // Each hand-drawn layer must carry the same parts, attached the same way.
  const errs = checkIcon(icon, btn.querySelector("svg"));
  for (const layer of ["glyph", "line"]) {
    if (!icon[layer]) continue;
    const tmp = document.createElement("div");
    tmp.innerHTML = `<svg viewBox="0 0 48 48">${icon[layer]}</svg>`;
    errs.push(...checkIcon(icon, tmp.firstElementChild).filter((e) => !e.startsWith("missing group")).map((e) => `${layer}: ${e}`));
  }
  problems += errs.length;
  const kind = (icon.motion ? icon.motion.map((m) => m.verb).join(" + ") : "bespoke") + (icon.glyph && icon.line ? " · glyph+line drawn" : "");
  name.innerHTML = `<b>${icon.label}</b><small>${kind}</small>` +
    (icon.motion
      ? errs.length
        ? `<div class="chk bad">✗ ${errs.join("<br>✗ ")}</div>`
        : `<div class="chk ok">✓ parts and attachments check out</div>`
      : `<div class="chk">— hand-written, not checked</div>`);
}
document.getElementById("sum").textContent =
  `${all.length} icons · ${problems ? `${problems} problem(s) found by the checker` : "checker found no problems"}`;
