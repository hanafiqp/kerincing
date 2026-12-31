// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "viewpoint", label: "Viewpoint", group: "Sights", story: "One coin, one look", color: "#7C8DB5", accent: "#4A90FF",
  body: "metal", size: 2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M21.3 24 A2.7 2.7 0 0 1 26.7 24 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M21.3 24 A2.7 2.7 0 0 1 26.7 24 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z" fill="#A9B6CE"/>
    <path class="sh" d="M15 45.9 A2.3 2.3 0 0 1 15 41.3 L33 41.3 A2.3 2.3 0 0 1 33 45.9 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M15 45.9 A2.3 2.3 0 0 1 15 41.3 L33 41.3 A2.3 2.3 0 0 1 33 45.9 Z" fill="#A9B6CE"/>
    </g>
    <g data-part="scope">
    <path class="sh" d="M7 8 H22 V26 H12 A5 5 0 0 1 7 21 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7 8 H22 V26 H12 A5 5 0 0 1 7 21 Z" fill="#4A90FF"/>
    <path class="sh" d="M41 8 H26 V26 H36 A5 5 0 0 0 41 21 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M41 8 H26 V26 H36 A5 5 0 0 0 41 21 Z" fill="#4A90FF"/>
    <path class="sh" d="M21.6 12 H26.4 A1.6 1.6 0 0 1 28 13.6 V19.4 A1.6 1.6 0 0 1 26.4 21 H21.6 A1.6 1.6 0 0 1 20 19.4 V13.6 A1.6 1.6 0 0 1 21.6 12 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M21.6 12 H26.4 A1.6 1.6 0 0 1 28 13.6 V19.4 A1.6 1.6 0 0 1 26.4 21 H21.6 A1.6 1.6 0 0 1 20 19.4 V13.6 A1.6 1.6 0 0 1 21.6 12 Z" fill="#4A90FF"/>
    <path d="M10.6 15.4 A3.8 3.8 0 1 0 18.2 15.4 A3.8 3.8 0 1 0 10.6 15.4 Z" fill="#d7e7ff"/>
    <path d="M29.8 15.4 A3.8 3.8 0 1 0 37.4 15.4 A3.8 3.8 0 1 0 29.8 15.4 Z" fill="#d7e7ff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M21.3 24 A2.7 2.7 0 0 1 26.7 24 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z"/>
    <path d="M21.3 24 A2.7 2.7 0 0 1 26.7 24 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z"/>
    <path class="gap" d="M15 45.9 A2.3 2.3 0 0 1 15 41.3 L33 41.3 A2.3 2.3 0 0 1 33 45.9 Z"/>
    <path d="M15 45.9 A2.3 2.3 0 0 1 15 41.3 L33 41.3 A2.3 2.3 0 0 1 33 45.9 Z"/>
    </g>
    <g data-part="scope">
    <path class="gap" d="M7 8 H22 V26 H12 A5 5 0 0 1 7 21 Z"/>
    <path d="M7 8 H22 V26 H12 A5 5 0 0 1 7 21 Z"/>
    <path class="gap" d="M41 8 H26 V26 H36 A5 5 0 0 0 41 21 Z"/>
    <path d="M41 8 H26 V26 H36 A5 5 0 0 0 41 21 Z"/>
    <path class="gap" d="M21.6 12 H26.4 A1.6 1.6 0 0 1 28 13.6 V19.4 A1.6 1.6 0 0 1 26.4 21 H21.6 A1.6 1.6 0 0 1 20 19.4 V13.6 A1.6 1.6 0 0 1 21.6 12 Z"/>
    <path d="M21.6 12 H26.4 A1.6 1.6 0 0 1 28 13.6 V19.4 A1.6 1.6 0 0 1 26.4 21 H21.6 A1.6 1.6 0 0 1 20 19.4 V13.6 A1.6 1.6 0 0 1 21.6 12 Z"/>
    <path class="ko" d="M10.6 15.4 A3.8 3.8 0 1 0 18.2 15.4 A3.8 3.8 0 1 0 10.6 15.4 Z"/>
    <path class="ko" d="M29.8 15.4 A3.8 3.8 0 1 0 37.4 15.4 A3.8 3.8 0 1 0 29.8 15.4 Z"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M21.3 24 A2.7 2.7 0 0 1 26.7 24 L26.7 42 A2.7 2.7 0 0 1 21.3 42 Z"/>
    <path class="s ac" d="M15 45.9 A2.3 2.3 0 0 1 15 41.3 L33 41.3 A2.3 2.3 0 0 1 33 45.9 Z"/>
    </g>
    <g data-part="scope">
    <path class="s ac" d="M7 8 H22 V26 H12 A5 5 0 0 1 7 21 Z"/>
    <path class="s ac" d="M41 8 H26 V26 H36 A5 5 0 0 0 41 21 Z"/>
    <path class="s ac" d="M21.6 12 H26.4 A1.6 1.6 0 0 1 28 13.6 V19.4 A1.6 1.6 0 0 1 26.4 21 H21.6 A1.6 1.6 0 0 1 20 19.4 V13.6 A1.6 1.6 0 0 1 21.6 12 Z"/>
    <path class="s lt" d="M10.6 15.4 A3.8 3.8 0 1 0 18.2 15.4 A3.8 3.8 0 1 0 10.6 15.4 Z"/>
    <path class="s lt" d="M29.8 15.4 A3.8 3.8 0 1 0 37.4 15.4 A3.8 3.8 0 1 0 29.8 15.4 Z"/>
    </g>`,
  pen: { 0: "M24 22.8 L24 43.2", 1: "M14.2 43.6 L33.8 43.6", 2: [6.8, 6.2], 3: [55.4, 6.2] },
  parts: { pole: null, scope: null },
  motion: [
    { verb: "ring", part: "scope", pivot: [24, 28], amp: 11, cycles: 2, tone: "none", sfx: "squeak" },
  ],
};
