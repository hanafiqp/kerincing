// Put an icon in an element and wire up press-to-play.
//
//   import bell from "./icons/bell.js";
//   import { mount } from "./mount.js";
//   mount(document.querySelector("#bell"), bell, { style: "fun", size: 48 });

import { trigger, reducedMotion } from "./player.js";
import { prepare, applyVariant } from "./variants.js";

// What a visitor reads and hears: a simple search icon is just "Search". "Search simple" is its name in lists.
export const nameOf = (icon) => (icon.simple ? icon.label.replace(/ simple$/, "") : icon.label);

// style: a name from STYLES in variants.js. color: overrides the icon's own color.
// bold: for an icon that is simple already (a clock, a star): true gives it the line and the color of the simple icons.
// sound, motion: true, false, or a function asked on every play (for a mute button). With both off
// the icon is a still picture. A visitor who asked their system for less motion never sees any.
// Returns { svg, play, destroy }. destroy() empties the element and stops listening to it.
export function mount(el, icon, { style = "fun", size = 48, color, bold = false, sound = true, motion = true } = {}) {
  el.innerHTML = icon.svg;
  const svg = el.querySelector("svg");
  prepare(svg);
  applyVariant(svg, style, icon, { size, color, bold });
  svg.style.width = svg.style.height = `${size}px`;
  svg.style.display = "inline-block";
  svg.style.overflow = "visible";
  svg.setAttribute("aria-hidden", "true");
  const name = nameOf(icon);
  el.title ||= name;
  if (!el.hasAttribute("aria-label") && !el.hasAttribute("aria-hidden")) el.setAttribute("aria-label", name);

  const wanted = (v) => (typeof v === "function" ? v() : v);
  const play = () => {
    trigger(svg, icon, { sound: wanted(sound), reduced: reducedMotion.matches || !wanted(motion) });
  };
  // Mouse plays on pointerdown, so it feels instant. Touch, pen and keyboard play
  // on click: browsers only let audio start from a tap that completes.
  let lastType = "";
  const ears = new AbortController(), { signal } = ears;
  el.addEventListener("pointerdown", (e) => {
    lastType = e.pointerType;
    if (e.pointerType === "mouse" && e.button === 0) play();
  }, { signal });
  el.addEventListener("click", (e) => {
    if (e.detail === 0 || lastType !== "mouse") play();
    lastType = "";
  }, { signal });
  const destroy = () => {
    ears.abort();
    svg.remove();
  };
  return { svg, play, destroy };
}
