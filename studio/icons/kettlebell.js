import { solid } from "./kit.js";
const C = { base: "#F06292", shade: "#C93F6E", light: "#FFDCE8" };
// Kettlebell: a wide, heavy ball with a flat base, and a thick handle with a flat top
// whose two horns run down into the ball's shoulders (wide, low hole: not a padlock).
const BODY = "M13 43 C8 39 7.5 32.5 9.5 27 C12 20.5 17.5 17 24 17 C30.5 17 36 20.5 38.5 27 C40.5 32.5 40 39 35 43 Z";
// Handle: outer edge clockwise, inner edge back the other way, so the middle stays a hole.
const HANDLE = "M10.5 25 C9 15 11 5.5 18.5 5.5 H29.5 C37 5.5 39 15 37.5 25 H32.5 C33.5 16.5 32 11 28.5 11 H19.5 C16 11 14.5 16.5 15.5 25 Z";
export default {
  name: "kettlebell", label: "Kettlebell", group: "Sports", story: "Kettlebell swings from its handle", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bell">
    ${solid(HANDLE, C, 1.2)}
    ${solid(BODY, C, 1.6)}
    <path class="hl" d="M13 31 C13.5 27 15.5 24 19 22" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="bell"><path d="${HANDLE}"/><path d="${BODY}"/><path class="ko dt" d="M12.6 31 C13 27 15 23.8 18.6 21.8 A1.1 1.1 0 0 1 19.6 23.8 C16.6 25.4 15 28 14.8 31.2 A1.1 1.1 0 0 1 12.6 31 Z"/></g>`,
  line: `
  <g data-part="bell"><path class="s" d="${HANDLE}"/><path class="s" d="${BODY}"/><path d="M14 31 C14.4 27.5 16 25 19 23.2"/></g>`,
  parts: { bell: null },
  motion: [
    { verb: "ring", sfx: "swoosh", part: "bell", pivot: [24, 6], style: "swing", amp: 22, cycles: 2, tone: "none" },
  ],
  pen: { 0: "M12.79 23.71 L12.77 19.29 Q12.76 16.77 13.37 14.31 L13.74 12.84 Q13.98 11.86 14.51 11 L14.61 10.84 Q15.05 10.13 15.66 9.58 Q16.27 9.02 17.07 8.84 L17.98 8.63 Q19.69 8.25 21.44 8.26 L28.21 8.28 Q29.19 8.29 30.15 8.5 L30.37 8.54 Q31.12 8.7 31.76 9.12 Q32.4 9.53 32.84 10.16 L33.17 10.61 Q33.93 11.69 34.34 12.94 L34.44 13.22 Q34.94 14.76 35.11 16.37 L35.15 16.72 Q35.36 18.67 35.3 20.64 L35.19 23.79", 1: [57.8, 6.7] },
};
