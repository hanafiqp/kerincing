import { trigger } from "./player.js";
import { checkIcon } from "./verbs.js";
import { all as everything } from "./icons/index.js";

// ?only=wallet,phone shows just those icons.
const only = new URLSearchParams(location.search).get("only")?.split(",");
const all = only ? everything.filter((i) => only.includes(i.name)) : everything;

const FRAMES = [0, 120, 250, 400, 600, 900, 1300];
const table = document.getElementById("sheet");
table.innerHTML = `<tr><th>icon</th>${FRAMES.map((t) => `<th>${t} ms</th>`).join("")}<th>play</th></tr>`;

let problems = 0;
for (const icon of all) {
  const tr = document.createElement("tr");
  const name = document.createElement("td");
  name.className = "name";
  tr.append(name);

  for (const t of FRAMES) {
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

  // Freeze each frame at its moment, silently.
  [...tr.querySelectorAll("td:not(.name):not(:last-child) svg")].forEach((svg, i) => {
    trigger(svg, icon, { sound: false, reduced: false });
    for (const a of svg.getAnimations({ subtree: true })) {
      a.pause();
      a.currentTime = FRAMES[i];
    }
  });

  const errs = checkIcon(icon, btn.querySelector("svg"));
  problems += errs.length;
  const kind = icon.motion ? icon.motion.map((m) => m.verb).join(" + ") : "bespoke";
  name.innerHTML = `<b>${icon.label}</b><small>${kind}</small>` +
    (icon.motion
      ? errs.length
        ? `<div class="chk bad">✗ ${errs.join("<br>✗ ")}</div>`
        : `<div class="chk ok">✓ parts and attachments check out</div>`
      : `<div class="chk">— hand-written, not checked</div>`);
}
document.getElementById("sum").textContent =
  `${all.length} icons · ${problems ? `${problems} problem(s) found by the checker` : "checker found no problems"}`;
