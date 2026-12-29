// The ranking. It follows the live totals: when an icon passes another, the rows change places.
import { onPlays, tally, totals } from "./plays.js";
import { moveOnHover, onSound, playIcon } from "./shared.js";
import { calm } from "./string.js";
import { list, load } from "virtual:icons";

const TOP = 50, HANG = 9, $ = (id) => document.getElementById(id), rows = new Map(), hung = new Map();
const icons = new Map(list.map((i) => [i.name, i])); // names first; a drawing comes with its group
const make = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.content.firstElementChild; };
const press = (el, icon) => {
  const svg = el.querySelector("svg");
  moveOnHover(el, svg, icon);
  el.addEventListener("click", () => { onSound(() => playIcon(svg, icon)); tally(icon.name); });
};
const rowOf = (icon) => {
  const el = make(`<li><b></b><button type="button" aria-label="Play ${icon.label}">${icon.svg}</button><a href="/studio/?icon=${icon.name}">${icon.label}</a><i></i><span></span></li>`);
  press(el.querySelector("button"), icon);
  return el;
};
const hangOf = (icon) => {
  const el = make(`<div class="hang"><i></i><button type="button" tabindex="-1">${icon.svg}</button><span></span></div>`);
  press(el.querySelector("button"), icon);
  return el;
};
// Put the elements in this order, each sliding from where it was.
function order(parent, els) {
  if (els.length === parent.children.length && els.every((el, i) => parent.children[i] === el)) return;
  const was = new Map([...parent.children].map((el) => [el, el.getBoundingClientRect()]));
  parent.replaceChildren(...els);
  if (calm.matches) return;
  for (const el of els) {
    const a = was.get(el), b = el.getBoundingClientRect();
    if (a && (a.top !== b.top || a.left !== b.left)) el.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.3, 1.25, .4, 1)" });
  }
}
let turn = 0;
async function draw() {
  if (!totals()) return;
  const mine = ++turn;
  const all = Object.entries(totals()).filter(([name, n]) => n > 0 && icons.has(name)).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])), top = all.slice(0, TOP), most = top[0]?.[1] ?? 1;
  $("wait").hidden = top.length > 0;
  $("wait").textContent = "Nobody has played an icon yet.";
  if (!top.length) return;
  const missing = new Set(top.map(([name]) => icons.get(name)).filter((i) => !i.svg).map((i) => i.group));
  if (missing.size) {
    try { for (const i of (await Promise.all([...missing].map(load))).flat()) icons.set(i.name, i); } catch { $("wait").hidden = false; $("wait").textContent = "The icons could not load. Reload the page to try again."; return; }
    if (mine !== turn) return;
  }
  const sum = all.reduce((n, [, k]) => n + k, 0);
  $("sum").textContent = `${sum.toLocaleString("en")} ${sum === 1 ? "play" : "plays"} so far, from every visitor together. The more an icon is played, the lower it hangs.`;
  let place = 0;
  order($("ranks"), top.map(([name, n], i) => {
    if (!rows.has(name)) rows.set(name, rowOf(icons.get(name)));
    const el = rows.get(name);
    if (!i || n < top[i - 1][1]) place = i + 1; // the same total shares a place
    el.querySelector("b").textContent = place;
    el.querySelector("span").textContent = `${n.toLocaleString("en")} ${n === 1 ? "play" : "plays"}`;
    el.style.setProperty("--n", n / most);
    return el;
  }));
  // First in the middle, the next ones to its left and right.
  const near = [];
  top.slice(0, HANG).forEach(([name, n], i) => {
    if (!hung.has(name)) hung.set(name, hangOf(icons.get(name)));
    const el = hung.get(name);
    el.dataset.place = i + 1;
    el.style.setProperty("--n", Math.sqrt(n / most));
    el.querySelector("span").textContent = n.toLocaleString("en");
    if (i % 2) near.push(el); else near.unshift(el);
  });
  order($("hangs"), near);
}
onPlays(draw);
draw();
setTimeout(() => { if (!totals()) $("wait").textContent = "The totals are not available right now. Try again in a minute."; }, 6000);
