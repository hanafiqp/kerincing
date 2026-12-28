import { solid, waves } from "./kit.js";
const C = { base: "#FFB21E", shade: "#D9870A", wood: "#8B5A3C", woodShade: "#6A4228", clapper: "#9C5E07" };
const BODY = "M24 12 C17.5 12 14.5 17 14.5 24 V29.5 C14.5 32 12.5 33 11 34 H37 C35.5 33 33.5 32 33.5 29.5 V24 C33.5 17 30.5 12 24 12 Z";
export default {
  name: "handbell", label: "Hand bell", story: "Swings, clapper lags, rings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${waves(C.shade, 4)}
  <g data-part="bell">
    <rect x="21.5" y="3.5" width="5" height="9.5" rx="2.5" fill="${C.wood}"/><rect x="21.5" y="10.5" width="5" height="2.5" fill="${C.woodShade}"/>
    <g data-part="clapper"><path d="M24 28 V36" stroke="${C.clapper}" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="37.5" r="3" fill="${C.clapper}"/></g>
    ${solid(BODY, C, 1.5)}
    <rect x="9" y="33" width="30" height="4.5" rx="2.25" fill="${C.shade}"/>
    <path d="M18.5 25 C18.5 20 20 17.5 22 16.4" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/></g>
</svg>`,
  parts: { waveL: null, waveR: null, bell: null, clapper: "bell" },
  motion: [{ verb: "ring", part: "bell", pivot: [24, 5], amp: 16, cycles: 3, lag: { part: "clapper", pivot: [24, 28], amp: 20 }, waves: ["waveL", "waveR"], pitch: 1175 }],
};
