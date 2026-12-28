// Concierge bell: the button is pressed, the dome rings and shivers,
// sound waves ripple out.
import { spring, ease } from "../player.js";

const C = { base: "#FFC23D", shade: "#E0961C", light: "#FFF1C4", plate: "#E3A23A", plateShade: "#B8761A" };
const box = (origin) => `style="transform-box:fill-box;transform-origin:${origin}"`;
const DOME = (y) => `M10 ${y} A14 14 0 0 1 38 ${y} Z`;

export default {
  name: "bell",
  label: "Concierge bell",
  story: "Pressed, rings, waves ripple out",
  color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="waveL" ${box("100% 50%")} opacity="0" fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round">
    <path d="M9 17 A9 9 0 0 0 5.5 24.5"/><path d="M5.5 12 A14 14 0 0 0 1.8 21.5"/>
  </g>
  <g data-part="waveR" ${box("0% 50%")} opacity="0" fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round">
    <path d="M39 17 A9 9 0 0 1 42.5 24.5"/><path d="M42.5 12 A14 14 0 0 1 46.2 21.5"/>
  </g>
  <g data-part="plate" ${box("50% 100%")}>
    <rect x="7" y="37" width="34" height="5" rx="2.5" fill="${C.plateShade}"/>
    <rect x="7" y="35" width="34" height="5" rx="2.5" fill="${C.plate}"/>
  </g>
  <g data-part="button" ${box("50% 100%")}>
    <rect x="22" y="14.5" width="4" height="7" rx="1.2" fill="${C.shade}"/>
    <rect x="17.5" y="12.5" width="13" height="4.5" rx="2.25" fill="${C.shade}"/>
    <rect x="17.5" y="11" width="13" height="4.5" rx="2.25" fill="${C.base}"/>
  </g>
  <g data-part="dome" ${box("50% 100%")}>
    <path d="${DOME(35)}" fill="${C.shade}"/>
    <path d="${DOME(33.5)}" fill="${C.base}"/>
    <rect x="8" y="32" width="32" height="4" rx="2" fill="${C.shade}"/>
    <path d="M15.2 27.5 A9.5 9.5 0 0 1 20 21.6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="24" cy="20.2" r="1.3" fill="${C.light}"/>
  </g>
</svg>`,

  play({ anim, sound }) {
    const up = spring({ stiffness: 420, damping: 14 });

    // Button goes down fast, springs back up.
    anim("button", [
      { transform: "none", easing: ease.in },
      { transform: "translateY(3.5px)", offset: 80 / (80 + up.duration), easing: up.easing },
      { transform: "none" },
    ], { duration: 80 + up.duration });

    // Dome takes the hit, then shivers while it rings.
    anim("dome", [
      { transform: "none", easing: ease.out },
      { transform: "scale(1.04, .93)", offset: 0.12 },
      { transform: "rotate(3.5deg)", offset: 0.24 },
      { transform: "rotate(-3deg)", offset: 0.36 },
      { transform: "rotate(2deg)", offset: 0.5 },
      { transform: "rotate(-1.2deg)", offset: 0.64 },
      { transform: "rotate(.6deg)", offset: 0.8 },
      { transform: "none" },
    ], { duration: 760, delay: 60, easing: ease.inOut });

    anim("plate", [
      { transform: "none" },
      { transform: "scale(1.02, .9)", offset: 0.3 },
      { transform: "none" },
    ], { duration: 260, delay: 70, easing: ease.out });

    // Waves ripple outward on both sides.
    for (const [p, dx] of [["waveL", -3], ["waveR", 3]]) {
      anim(p, [
        { opacity: 0, transform: "scale(.8)" },
        { opacity: 1, transform: `translateX(${dx * 0.4}px) scale(1)`, offset: 0.2 },
        { opacity: 0, transform: `translateX(${dx}px) scale(1.15)` },
      ], { duration: 640, delay: 90, easing: ease.out });
    }

    // Sound: tiny button tick, then a bright ring with metal overtones.
    sound.noise(0, 0.02, { f: 2600, q: 2, gain: 0.1 });
    const t = 0.08, f = 1568; // G6
    sound.noise(t, 0.015, { filter: "highpass", f: 5000, gain: 0.22 });
    [[1, 0.3, 1.7, 0], [1, 0.12, 1.4, 7], [2.76, 0.12, 1.0, 0], [5.4, 0.05, 0.45, 0], [8.9, 0.02, 0.2, 0]].forEach(
      ([r, g, d, detune]) => sound.tone(t, f * r, d, { gain: g, attack: 0.002, detune }),
    );
  },
};
