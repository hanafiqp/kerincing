// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "skull", label: "Skull", group: "Body", story: "Jaw clacks", color: "#7C8DB5",
  body: "ceramic", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="jaw">
    <path class="sh" d="M15 33 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M15 33 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 Z" fill="#7C8DB5"/>
    <path d="M21 37.6 L21 43 M27 37.6 L27 43" fill="none" stroke="#606e92" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="skull">
    <path class="sh" d="M24 4 C35.6 4 43 11.6 43 21.4 C43 28 39.4 31.4 36 33 V35.4 A2 2 0 0 1 34 37.4 H14 A2 2 0 0 1 12 35.4 V33 C8.6 31.4 5 28 5 21.4 C5 11.6 12.4 4 24 4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M24 4 C35.6 4 43 11.6 43 21.4 C43 28 39.4 31.4 36 33 V35.4 A2 2 0 0 1 34 37.4 H14 A2 2 0 0 1 12 35.4 V33 C8.6 31.4 5 28 5 21.4 C5 11.6 12.4 4 24 4 Z" fill="#7C8DB5"/>
    <path d="M11.2 21.6 A4.8 4.8 0 1 0 20.8 21.6 A4.8 4.8 0 1 0 11.2 21.6 Z" fill="#26315C"/>
    <path d="M27.2 21.6 A4.8 4.8 0 1 0 36.8 21.6 A4.8 4.8 0 1 0 27.2 21.6 Z" fill="#26315C"/>
    <path d="M24 26.4 L26.8 31.4 H21.2 Z" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="jaw">
    <path class="gap" d="M15 33 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 Z"/>
    <path d="M15 33 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 Z"/>
    <path class="ko" d="M20.9 37.6 Q19.6 37.6 19.6 38.9 L19.6 41.7 Q19.6 43 20.9 43 L21.1 43 Q22.4 43 22.4 41.7 L22.4 38.9 Q22.4 37.6 21.1 37.6 Z"/>
    <path class="ko" d="M26.9 37.6 Q25.6 37.6 25.6 38.9 L25.6 41.7 Q25.6 43 26.9 43 L27.1 43 Q28.4 43 28.4 41.7 L28.4 38.9 Q28.4 37.6 27.1 37.6 Z"/>
    </g>
    <g data-part="skull">
    <path class="gap" d="M24 4 C35.6 4 43 11.6 43 21.4 C43 28 39.4 31.4 36 33 V35.4 A2 2 0 0 1 34 37.4 H14 A2 2 0 0 1 12 35.4 V33 C8.6 31.4 5 28 5 21.4 C5 11.6 12.4 4 24 4 Z"/>
    <path d="M24 4 C35.6 4 43 11.6 43 21.4 C43 28 39.4 31.4 36 33 V35.4 A2 2 0 0 1 34 37.4 H14 A2 2 0 0 1 12 35.4 V33 C8.6 31.4 5 28 5 21.4 C5 11.6 12.4 4 24 4 Z"/>
    <path class="ko" d="M11.2 21.6 A4.8 4.8 0 1 0 20.8 21.6 A4.8 4.8 0 1 0 11.2 21.6 Z"/>
    <path class="ko" d="M27.2 21.6 A4.8 4.8 0 1 0 36.8 21.6 A4.8 4.8 0 1 0 27.2 21.6 Z"/>
    <path class="ko" d="M24 26.4 L26.8 31.4 H21.2 Z"/>
    </g>`,
  line: `
    <g data-part="jaw">
    <path class="s" d="M15 33 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 Z"/>
    <path d="M21 37.6 L21 43 M27 37.6 L27 43"/>
    </g>
    <g data-part="skull">
    <path class="s" d="M24 4 C35.6 4 43 11.6 43 21.4 C43 28 39.4 31.4 36 33 V35.4 A2 2 0 0 1 34 37.4 H14 A2 2 0 0 1 12 35.4 V33 C8.6 31.4 5 28 5 21.4 C5 11.6 12.4 4 24 4 Z"/>
    <path class="s lt" d="M11.2 21.6 A4.8 4.8 0 1 0 20.8 21.6 A4.8 4.8 0 1 0 11.2 21.6 Z"/>
    <path class="s lt" d="M27.2 21.6 A4.8 4.8 0 1 0 36.8 21.6 A4.8 4.8 0 1 0 27.2 21.6 Z"/>
    <path class="s lt" d="M24 26.4 L26.8 31.4 H21.2 Z"/>
    </g>`,
  pen: { 2: [14, 7.4] },
  parts: { jaw: null, skull: null },
  motion: [
    { verb: "slide", part: "jaw", by: [0, 2.4], hold: 60, sfx: "rattle" },
    { verb: "slide", part: "skull", by: [0, -1.4], hold: 50, sfx: "none" },
  ],
};
