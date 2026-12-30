// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "link-x", label: "Link x", group: "Basic tools", story: "Links tug, x shakes no", color: "#34C98A", accent: "#FF5263",
  body: "metal", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="link1">
    <path class="sh" d="M17.3 41.3 L26.3 32.3 A7.5 7.5 0 0 0 15.7 21.7 L6.7 30.7 A7.5 7.5 0 0 0 17.3 41.3 Z" fill="#1F9A66" transform="translate(0 1.6)"/>
    <path d="M17.3 41.3 L26.3 32.3 A7.5 7.5 0 0 0 15.7 21.7 L6.7 30.7 A7.5 7.5 0 0 0 17.3 41.3 Z" fill="#34C98A"/>
    <path d="M15.57 35.97 L20.97 30.57 A2.5 2.5 0 0 0 17.43 27.03 L12.03 32.43 A2.5 2.5 0 0 0 15.57 35.97 Z" fill="#D3F5E5"/>
    </g>
    <g data-part="link2">
    <path class="sh" d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z" fill="#1F9A66" transform="translate(0 1.6)"/>
    <path d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z" fill="#34C98A"/>
    <path d="M30.57 20.97 L35.97 15.57 A2.5 2.5 0 0 0 32.43 12.03 L27.03 17.43 A2.5 2.5 0 0 0 30.57 20.97 Z" fill="#D3F5E5"/>
    <path class="hl" d="M24.6 18 L31 11.6" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="link1">
    <path d="M17.3 41.3 L26.3 32.3 A7.5 7.5 0 0 0 15.7 21.7 L6.7 30.7 A7.5 7.5 0 0 0 17.3 41.3 Z"/>
    <path class="ko" d="M15.57 35.97 L20.97 30.57 A2.5 2.5 0 0 0 17.43 27.03 L12.03 32.43 A2.5 2.5 0 0 0 15.57 35.97 Z"/>
    </g>
    <g data-part="link2">
    <path class="gap" d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z"/>
    <path d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z"/>
    <path class="ko" d="M30.57 20.97 L35.97 15.57 A2.5 2.5 0 0 0 32.43 12.03 L27.03 17.43 A2.5 2.5 0 0 0 30.57 20.97 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="link1">
    <path class="s" d="M17.3 41.3 L26.3 32.3 A7.5 7.5 0 0 0 15.7 21.7 L6.7 30.7 A7.5 7.5 0 0 0 17.3 41.3 Z"/>
    <path class="s lt" d="M15.57 35.97 L20.97 30.57 A2.5 2.5 0 0 0 17.43 27.03 L12.03 32.43 A2.5 2.5 0 0 0 15.57 35.97 Z"/>
    </g>
    <g data-part="link2">
    <path class="s" d="M32.3 26.3 L41.3 17.3 A7.5 7.5 0 0 0 30.7 6.7 L21.7 15.7 A7.5 7.5 0 0 0 32.3 26.3 Z"/>
    <path class="s lt" d="M30.57 20.97 L35.97 15.57 A2.5 2.5 0 0 0 32.43 12.03 L27.03 17.43 A2.5 2.5 0 0 0 30.57 20.97 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [39.2, 5.6], 1: "M20.05 27.95 L12.95 35.05", 2: [18.8, 5.6], 3: "M35.05 12.95 L27.95 20.05" },
  parts: { base: null, link1: "base", link2: "base", mark: null },
  motion: [
    { verb: "slide", by: [3, -3], hold: 50, sfx: "touch", part: "link2" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
