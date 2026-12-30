// Concierge bell: the button is pressed, the dome rings and shivers,
// sound waves ripple out.
import { spring, ease } from "../player.js";

const C = { base: "#FFC23D", shade: "#E0961C", light: "#FFF1C4", plate: "#E3A23A", plateShade: "#B8761A" };
const box = (origin) => `style="transform-box:fill-box;transform-origin:${origin}"`;
const DOME = (y) => `M10 ${y} A14 14 0 0 1 38 ${y} Z`;

export default {
  name: "bell", group: "Front desk",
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
    <rect class="sh" x="7" y="37" width="34" height="5" rx="2.5" fill="${C.plateShade}"/>
    <rect x="7" y="35" width="34" height="5" rx="2.5" fill="${C.plate}"/>
  </g>
  <g data-part="button" ${box("50% 100%")}>
    <rect x="22" y="14.5" width="4" height="7" rx="1.2" fill="${C.shade}"/>
    <rect class="sh" x="17.5" y="12.5" width="13" height="4.5" rx="2.25" fill="${C.shade}"/>
    <rect x="17.5" y="11" width="13" height="4.5" rx="2.25" fill="${C.base}"/>
  </g>
  <g data-part="dome" ${box("50% 100%")}>
    <path class="sh" d="${DOME(35)}" fill="${C.shade}"/>
    <path d="${DOME(33.5)}" fill="${C.base}"/>
    <rect class="sh" x="8" y="32" width="32" height="4" rx="2" fill="${C.shade}"/>
    <path class="hl" d="M15.2 27.5 A9.5 9.5 0 0 1 20 21.6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.6" stroke-linecap="round"/>
    <circle class="dt" cx="24" cy="20.2" r="1.3" fill="${C.light}"/>
  </g>
</svg>`,
  glyph: `
  <g data-part="waveL" ${box("100% 50%")} opacity="0">
    <path d="M8.27 16.05 A10.2 10.2 0 0 0 4.3 24.55 A1.2 1.2 0 0 0 6.7 24.45 A7.8 7.8 0 0 1 9.73 17.95 A1.2 1.2 0 0 0 8.27 16.05 Z"/>
    <path d="M4.62 11.19 A15.2 15.2 0 0 0 0.6 21.5 A1.2 1.2 0 0 0 3 21.5 A12.8 12.8 0 0 1 6.38 12.81 A1.2 1.2 0 0 0 4.62 11.19 Z"/></g>
  <g data-part="waveR" ${box("0% 50%")} opacity="0">
    <path d="M39.73 16.05 A10.2 10.2 0 0 1 43.7 24.55 A1.2 1.2 0 0 1 41.3 24.45 A7.8 7.8 0 0 0 38.27 17.95 A1.2 1.2 0 0 1 39.73 16.05 Z"/>
    <path d="M43.38 11.19 A15.2 15.2 0 0 1 47.4 21.5 A1.2 1.2 0 0 1 45 21.5 A12.8 12.8 0 0 0 41.62 12.81 A1.2 1.2 0 0 1 43.38 11.19 Z"/></g>
  <g data-part="plate" ${box("50% 100%")}><rect x="6" y="36" width="36" height="5" rx="2.5"/></g>
  <g data-part="button" ${box("50% 100%")}><rect x="22" y="14.5" width="4" height="7"/><rect x="17.5" y="11" width="13" height="4.5" rx="2.25"/></g>
  <g data-part="dome" ${box("50% 100%")}>
    <path class="gap" d="${DOME(33.5)}"/><rect class="gap" x="8" y="32" width="32" height="4" rx="2"/>
    <path d="${DOME(33.5)}"/><rect x="8" y="32" width="32" height="4" rx="2"/>
    <path class="ko dt" d="M14.3 27.6 A10.4 10.4 0 0 1 19.5 20.7 A1.2 1.2 0 0 1 20.5 22.5 A8 8 0 0 0 16.7 27.6 A1.2 1.2 0 0 1 14.3 27.6 Z"/></g>`,
  // Fun is drawn from this layer: dome and rim share one outline, so the bell reads gold, not navy.
  line: `
  <g data-part="waveL" ${box("100% 50%")} opacity="0"><path d="M9 17 A9 9 0 0 0 5.5 24.5"/><path d="M5.5 12 A14 14 0 0 0 1.8 21.5"/></g>
  <g data-part="waveR" ${box("0% 50%")} opacity="0"><path d="M39 17 A9 9 0 0 1 42.5 24.5"/><path d="M42.5 12 A14 14 0 0 1 46.2 21.5"/></g>
  <g data-part="plate" ${box("50% 100%")}><rect class="s" x="5.5" y="36" width="37" height="5.5" rx="2.75"/></g>
  <g data-part="button" ${box("50% 100%")}><path d="M24 15.5 V20"/><rect class="s" x="17" y="10.5" width="14" height="5" rx="2.5"/></g>
  <g data-part="dome" ${box("50% 100%")}><path class="s" d="M10.1 32 A14 14 0 0 1 37.9 32 H38 A2 2 0 0 1 38 36 H10 A2 2 0 0 1 10 32 Z"/></g>`,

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
  pen: { 4: "M41.2 38.75 L6.8 38.75", 6: "M29.7 13 L18.3 13", 7: [28.4, 6.2] },
};
