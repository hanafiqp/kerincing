// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "link-edit", label: "Link edit", group: "Find & link", story: "Links tug, pencil scribbles", color: "#34C98A", accent: "#FF8F4A",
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
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#FF8F4A"/>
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
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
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
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 0: [4.4, 6.2], 1: "M20.05 27.95 L12.95 35.05", 2: [18.8, 6.2], 3: "M35.05 12.95 L27.95 20.05" },
  parts: { base: null, link1: "base", link2: "base", mark: null },
  motion: [
    { verb: "slide", by: [3, -3], hold: 50, sfx: "clink", part: "link2" },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
