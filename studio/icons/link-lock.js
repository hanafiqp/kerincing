// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "link-lock", label: "Link lock", group: "Find & link", story: "Links tug, lock snaps", color: "#34C98A", accent: "#FFC83D",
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
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [4.4, 6.2], 1: "M20.05 27.95 L12.95 35.05", 2: [18.8, 6.2], 3: "M35.05 12.95 L27.95 20.05" },
  parts: { base: null, link1: "base", link2: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [3, -3], hold: 50, sfx: "clink", part: "link2" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
