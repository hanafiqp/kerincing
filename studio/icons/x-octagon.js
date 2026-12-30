// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "x-octagon", label: "X octagon", group: "Basic badges", story: "Sign shudders, x shakes no", color: "#FF5263",
  body: "metal", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z" fill="#c14256" transform="translate(0 1.7)"/>
    <path d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M16.5 18.97 A1.75 1.75 0 0 1 18.97 16.5 L31.5 29.03 A1.75 1.75 0 0 1 29.03 31.5 Z" fill="#ffd9dd"/>
    <path d="M29.03 16.5 A1.75 1.75 0 0 1 31.5 18.97 L18.97 31.5 A1.75 1.75 0 0 1 16.5 29.03 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.5 18.97 A1.75 1.75 0 0 1 18.97 16.5 L31.5 29.03 A1.75 1.75 0 0 1 29.03 31.5 Z"/>
    <path class="ko" d="M29.03 16.5 A1.75 1.75 0 0 1 31.5 18.97 L18.97 31.5 A1.75 1.75 0 0 1 16.5 29.03 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z"/>
    <g data-part="mark">
    <path d="M17.74 17.74 L30.26 30.26 M30.26 17.74 L17.74 30.26"/>
    </g>
    </g>`,
  pen: { 0: [108.8, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 24], style: "rattle", amp: 5, cycles: 2, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 24], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
