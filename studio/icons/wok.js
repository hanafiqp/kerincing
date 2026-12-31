// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wok", label: "Wok", group: "Kitchen things", story: "Tossed high", color: "#7C8DB5", accent: "#FF8A3D",
  body: "metal", size: 1.2,
  glass: { front: ["pan"], back: ["food"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="food">
    <path class="sh" d="M13 12 A4 4 0 1 0 21 12 A4 4 0 1 0 13 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13 12 A4 4 0 1 0 21 12 A4 4 0 1 0 13 12 Z" fill="#FF8A3D"/>
    <path class="sh" d="M23.4 8 A3.6 3.6 0 1 0 30.6 8 A3.6 3.6 0 1 0 23.4 8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M23.4 8 A3.6 3.6 0 1 0 30.6 8 A3.6 3.6 0 1 0 23.4 8 Z" fill="#FF8A3D"/>
    <path class="sh" d="M29.6 14.6 A3.4 3.4 0 1 0 36.4 14.6 A3.4 3.4 0 1 0 29.6 14.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29.6 14.6 A3.4 3.4 0 1 0 36.4 14.6 A3.4 3.4 0 1 0 29.6 14.6 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="pan">
    <path class="sh" d="M3 23 H39 C38 35 30 41 21 41 C12 41 4 35 3 23 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3 23 H39 C38 35 30 41 21 41 C12 41 4 35 3 23 Z" fill="#7C8DB5"/>
    <path class="sh" d="M38.32 27.12 A2.5 2.5 0 0 1 35.68 22.88 L43.68 17.88 A2.5 2.5 0 0 1 46.32 22.12 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M38.32 27.12 A2.5 2.5 0 0 1 35.68 22.88 L43.68 17.88 A2.5 2.5 0 0 1 46.32 22.12 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="food">
    <path class="gap" d="M13 12 A4 4 0 1 0 21 12 A4 4 0 1 0 13 12 Z"/>
    <path d="M13 12 A4 4 0 1 0 21 12 A4 4 0 1 0 13 12 Z"/>
    <path class="gap" d="M23.4 8 A3.6 3.6 0 1 0 30.6 8 A3.6 3.6 0 1 0 23.4 8 Z"/>
    <path d="M23.4 8 A3.6 3.6 0 1 0 30.6 8 A3.6 3.6 0 1 0 23.4 8 Z"/>
    <path class="gap" d="M29.6 14.6 A3.4 3.4 0 1 0 36.4 14.6 A3.4 3.4 0 1 0 29.6 14.6 Z"/>
    <path d="M29.6 14.6 A3.4 3.4 0 1 0 36.4 14.6 A3.4 3.4 0 1 0 29.6 14.6 Z"/>
    </g>
    <g data-part="pan">
    <path class="gap" d="M3 23 H39 C38 35 30 41 21 41 C12 41 4 35 3 23 Z"/>
    <path d="M3 23 H39 C38 35 30 41 21 41 C12 41 4 35 3 23 Z"/>
    <path class="gap" d="M38.32 27.12 A2.5 2.5 0 0 1 35.68 22.88 L43.68 17.88 A2.5 2.5 0 0 1 46.32 22.12 Z"/>
    <path d="M38.32 27.12 A2.5 2.5 0 0 1 35.68 22.88 L43.68 17.88 A2.5 2.5 0 0 1 46.32 22.12 Z"/>
    </g>`,
  line: `
    <g data-part="food">
    <path class="s ac" d="M13 12 A4 4 0 1 0 21 12 A4 4 0 1 0 13 12 Z"/>
    <path class="s ac" d="M23.4 8 A3.6 3.6 0 1 0 30.6 8 A3.6 3.6 0 1 0 23.4 8 Z"/>
    <path class="s ac" d="M29.6 14.6 A3.4 3.4 0 1 0 36.4 14.6 A3.4 3.4 0 1 0 29.6 14.6 Z"/>
    </g>
    <g data-part="pan">
    <path class="s" d="M3 23 H39 C38 35 30 41 21 41 C12 41 4 35 3 23 Z"/>
    <path class="s" d="M38.32 27.12 A2.5 2.5 0 0 1 35.68 22.88 L43.68 17.88 A2.5 2.5 0 0 1 46.32 22.12 Z"/>
    </g>`,
  pen: { 3: [18.2, 6.6], 4: "M36.15 25.53 L45.85 19.47" },
  parts: { food: null, pan: null },
  motion: [
    { verb: "slide", part: "food", by: [0, -5], hold: 40, sfx: "sizzle" },
    { verb: "ring", part: "pan", pivot: [21, 40], amp: 6, cycles: 2, tone: "none", sfx: "none" },
  ],
};
