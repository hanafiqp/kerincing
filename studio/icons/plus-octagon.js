// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "plus-octagon", label: "Plus octagon", group: "Basic badges", story: "Sign shudders, plus spins in", color: "#5B7CFF",
  body: "metal", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z" fill="#4861c9" transform="translate(0 1.7)"/>
    <path d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M15.58 25.75 A1.75 1.75 0 0 1 15.58 22.25 L32.42 22.25 A1.75 1.75 0 0 1 32.42 25.75 Z" fill="#dbe2ff"/>
    <path d="M22.25 15.58 A1.75 1.75 0 0 1 25.75 15.58 L25.75 32.42 A1.75 1.75 0 0 1 22.25 32.42 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.58 25.75 A1.75 1.75 0 0 1 15.58 22.25 L32.42 22.25 A1.75 1.75 0 0 1 32.42 25.75 Z"/>
    <path class="ko" d="M22.25 15.58 A1.75 1.75 0 0 1 25.75 15.58 L25.75 32.42 A1.75 1.75 0 0 1 22.25 32.42 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z"/>
    <g data-part="mark">
    <path d="M15.58 24 L32.42 24 M24 15.58 L24 32.42"/>
    </g>
    </g>`,
  pen: { 0: [108.8, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 24], style: "rattle", amp: 5, cycles: 2, tone: "none", sfx: "none" },
    { verb: "spin", part: "mark", pivot: [24, 24], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
