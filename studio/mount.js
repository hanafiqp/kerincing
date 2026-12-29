// Put an icon in an element and wire up press-to-play.
//
//   import bell from "./icons/bell.js";
//   import { mount } from "./mount.js";
//   mount(document.querySelector("#bell"), bell, { style: "fun", size: 48 });

import { trigger, reducedMotion } from "./player.js";
import { prepare, applyVariant } from "./variants.js";

// style: a name from STYLES in variants.js. color: overrides the icon's own color.
// sound, motion: true, false, or a function asked on every play (for a mute button). With both off
// the icon is a still picture. A visitor who asked their system for less motion never sees any.
// Returns { svg, play, destroy }. destroy() empties the element and stops listening to it.
export function mount(el, icon, { style = "fun", size = 48, color, sound = true, motion = true } = {}) {
  el.innerHTML = icon.svg;
  const svg = el.querySelector("svg");
  prepare(svg);
  applyVariant(svg, style, icon, { size, color });
  svg.style.width = svg.style.height = `${size}px`;
  svg.style.display = "inline-block";
  svg.style.overflow = "visible";
  svg.setAttribute("aria-hidden", "true");
  el.title ||= icon.label;
  if (!el.hasAttribute("aria-label") && !el.hasAttribute("aria-hidden")) el.setAttribute("aria-label", icon.label);

  const wanted = (v) => (typeof v === "function" ? v() : v);
  const play = () => {
    const r = svg.getBoundingClientRect();
    const pan = innerWidth ? ((r.left + r.width / 2) / innerWidth) * 1.6 - 0.8 : 0;
    trigger(svg, icon, { pan, sound: wanted(sound), reduced: reducedMotion.matches || !wanted(motion) });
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
