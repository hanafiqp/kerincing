// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "campsite", label: "Campsite", group: "Sights", story: "Fire's on", color: "#FF8A3D", accent: "#FFBE2E",
  body: "cloth", size: 2,
  glass: { front: ["tent"], back: ["fire"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tent">
    <path class="sh" d="M20 6 A2 2 0 0 1 23 6 L40 39 A2 2 0 0 1 38 42 H5 A2 2 0 0 1 3.2 39 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M20 6 A2 2 0 0 1 23 6 L40 39 A2 2 0 0 1 38 42 H5 A2 2 0 0 1 3.2 39 Z" fill="#FF8A3D"/>
    <path d="M21.6 20 L30 42 H13 Z" fill="#26315C"/>
    </g>
    <g data-part="fire">
    <path class="sh" d="M38 25 C43 30 45 33 45 37 A7 7 0 0 1 31 37 C31 33 34 31 38 25 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38 25 C43 30 45 33 45 37 A7 7 0 0 1 31 37 C31 33 34 31 38 25 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tent">
    <path class="gap" d="M20 6 A2 2 0 0 1 23 6 L40 39 A2 2 0 0 1 38 42 H5 A2 2 0 0 1 3.2 39 Z"/>
    <path d="M20 6 A2 2 0 0 1 23 6 L40 39 A2 2 0 0 1 38 42 H5 A2 2 0 0 1 3.2 39 Z"/>
    <path class="ko" d="M21.6 20 L30 42 H13 Z"/>
    </g>
    <g data-part="fire">
    <path class="gap" d="M38 25 C43 30 45 33 45 37 A7 7 0 0 1 31 37 C31 33 34 31 38 25 Z"/>
    <path d="M38 25 C43 30 45 33 45 37 A7 7 0 0 1 31 37 C31 33 34 31 38 25 Z"/>
    </g>`,
  line: `
    <g data-part="tent">
    <path class="s" d="M20 6 A2 2 0 0 1 23 6 L40 39 A2 2 0 0 1 38 42 H5 A2 2 0 0 1 3.2 39 Z"/>
    <path class="s lt" d="M21.6 20 L30 42 H13 Z"/>
    </g>
    <g data-part="fire">
    <path class="s ac" d="M38 25 C43 30 45 33 45 37 A7 7 0 0 1 31 37 C31 33 34 31 38 25 Z"/>
    </g>`,
  pen: { 0: [13.4, 7.4] },
  parts: { tent: null, fire: null },
  motion: [
    { verb: "pop", part: "fire", scale: 1.16, sfx: "fire", beats: 2, gap: 120 },
    { verb: "press", part: "tent", depth: 1.2, sfx: "none" },
  ],
};
