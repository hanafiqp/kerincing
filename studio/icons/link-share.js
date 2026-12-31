// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "link-share", label: "Link share", group: "Find & link", story: "Links tug, share spreads", color: "#34C98A", accent: "#3F9BFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z" fill="#fff"/>
    <path d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z" fill="#fff"/>
    <path d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z" fill="#fff"/>
    <path d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z" fill="#fff"/>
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
    <path class="ko" d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z"/>
    <path class="ko" d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z"/>
    <path class="ko" d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z"/>
    <path class="ko" d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z"/>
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
    <path d="M38.5 31.6 L32.7 34.6 L38.5 37.6"/>
    <circle class="s lt" cx="38.5" cy="31.6" r="1.4"/>
    <circle class="s lt" cx="32.7" cy="34.6" r="1.4"/>
    <circle class="s lt" cx="38.5" cy="37.6" r="1.4"/>
    </g>`,
  pen: { 0: [39.2, 6.2], 1: "M20.05 27.95 L12.95 35.05", 2: [18.8, 6.2], 3: "M35.05 12.95 L27.95 20.05" },
  parts: { base: null, link1: "base", link2: "base", mark: null },
  motion: [
    { verb: "slide", by: [3, -3], hold: 50, sfx: "clink", part: "link2" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
