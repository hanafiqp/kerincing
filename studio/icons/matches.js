// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "matches", label: "Matches", group: "Camping", story: "Strikes a light", color: "#FF8A3D", accent: "#4A90FF",
  body: "wood", size: 0.1,
  glass: { front: ["flame"], back: ["box", "stick"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M7 23 H29 A3 3 0 0 1 32 26 V41 A3 3 0 0 1 29 44 H7 A3 3 0 0 1 4 41 V26 A3 3 0 0 1 7 23 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7 23 H29 A3 3 0 0 1 32 26 V41 A3 3 0 0 1 29 44 H7 A3 3 0 0 1 4 41 V26 A3 3 0 0 1 7 23 Z" fill="#4A90FF"/>
    <path d="M10.2 28 H25.8 A1.6 1.6 0 0 1 27.4 29.6 V37.4 A1.6 1.6 0 0 1 25.8 39 H10.2 A1.6 1.6 0 0 1 8.6 37.4 V29.6 A1.6 1.6 0 0 1 10.2 28 Z" fill="#d7e7ff"/>
    </g>
    <g data-part="stick">
    <path class="sh" d="M36.67 13.08 A2.1 2.1 16 0 1 40.7 14.24 L33.26 40.19 A2.1 2.1 16 0 1 29.22 39.03 Z" fill="#b19373" transform="translate(0 1.6)"/>
    <path d="M36.67 13.08 A2.1 2.1 16 0 1 40.7 14.24 L33.26 40.19 A2.1 2.1 16 0 1 29.22 39.03 Z" fill="#E9C08A"/>
    </g>
    <g data-part="flame">
    <path class="sh" d="M38.6 2.6 C44 7 45.6 11 43.6 14.6 C41.6 18 36 18 34.4 14.4 C33 11 36 8 38.6 2.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M38.6 2.6 C44 7 45.6 11 43.6 14.6 C41.6 18 36 18 34.4 14.4 C33 11 36 8 38.6 2.6 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M7 23 H29 A3 3 0 0 1 32 26 V41 A3 3 0 0 1 29 44 H7 A3 3 0 0 1 4 41 V26 A3 3 0 0 1 7 23 Z"/>
    <path d="M7 23 H29 A3 3 0 0 1 32 26 V41 A3 3 0 0 1 29 44 H7 A3 3 0 0 1 4 41 V26 A3 3 0 0 1 7 23 Z"/>
    <path class="ko" d="M10.2 28 H25.8 A1.6 1.6 0 0 1 27.4 29.6 V37.4 A1.6 1.6 0 0 1 25.8 39 H10.2 A1.6 1.6 0 0 1 8.6 37.4 V29.6 A1.6 1.6 0 0 1 10.2 28 Z"/>
    </g>
    <g data-part="stick">
    <path class="gap" d="M36.67 13.08 A2.1 2.1 16 0 1 40.7 14.24 L33.26 40.19 A2.1 2.1 16 0 1 29.22 39.03 Z"/>
    <path d="M36.67 13.08 A2.1 2.1 16 0 1 40.7 14.24 L33.26 40.19 A2.1 2.1 16 0 1 29.22 39.03 Z"/>
    </g>
    <g data-part="flame">
    <path class="gap" d="M38.6 2.6 C44 7 45.6 11 43.6 14.6 C41.6 18 36 18 34.4 14.4 C33 11 36 8 38.6 2.6 Z"/>
    <path d="M38.6 2.6 C44 7 45.6 11 43.6 14.6 C41.6 18 36 18 34.4 14.4 C33 11 36 8 38.6 2.6 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s ac" d="M7 23 H29 A3 3 0 0 1 32 26 V41 A3 3 0 0 1 29 44 H7 A3 3 0 0 1 4 41 V26 A3 3 0 0 1 7 23 Z"/>
    <path class="s lt" d="M10.2 28 H25.8 A1.6 1.6 0 0 1 27.4 29.6 V37.4 A1.6 1.6 0 0 1 25.8 39 H10.2 A1.6 1.6 0 0 1 8.6 37.4 V29.6 A1.6 1.6 0 0 1 10.2 28 Z"/>
    </g>
    <g data-part="stick">
    <path class="s ac" d="M36.67 13.08 A2.1 2.1 16 0 1 40.7 14.24 L33.26 40.19 A2.1 2.1 16 0 1 29.22 39.03 Z"/>
    </g>
    <g data-part="flame">
    <path class="s" d="M38.6 2.6 C44 7 45.6 11 43.6 14.6 C41.6 18 36 18 34.4 14.4 C33 11 36 8 38.6 2.6 Z"/>
    </g>`,
  pen: { 0: [13.4, 6.6], 2: "M38.85 13.08 L31.08 40.19" },
  parts: { box: null, stick: null, flame: null },
  motion: [
    { verb: "slide", part: "flame", by: [0, -2.4], hold: 50, sfx: "fire" },
    { verb: "ring", part: "stick", pivot: [32, 40], amp: 7, cycles: 2, tone: "none", sfx: "none" },
  ],
};
