// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "info-octagon", label: "Info octagon", group: "Basic badges", story: "Sign shudders, i hops", color: "#3F9BFF",
  body: "metal", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z" fill="#3378c9" transform="translate(0 1.7)"/>
    <path d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M22.25 22.7 A1.75 1.75 0 0 1 25.75 22.7 L25.75 33.07 A1.75 1.75 0 0 1 22.25 33.07 Z" fill="#d5e9ff"/>
    <path d="M21.97 15.36 A2.03 2.03 0 1 0 26.03 15.36 A2.03 2.03 0 1 0 21.97 15.36 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 22.7 A1.75 1.75 0 0 1 25.75 22.7 L25.75 33.07 A1.75 1.75 0 0 1 22.25 33.07 Z"/>
    <path class="ko" d="M21.97 15.36 A2.03 2.03 0 1 0 26.03 15.36 A2.03 2.03 0 1 0 21.97 15.36 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z"/>
    <g data-part="mark">
    <path d="M24 22.7 L24 33.07"/>
    <circle class="dot" cx="24" cy="15.36" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [108.8, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 24], style: "rattle", amp: 5, cycles: 2, tone: "none", sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.2, sfx: "ping", delay: 150 },
  ],
};
