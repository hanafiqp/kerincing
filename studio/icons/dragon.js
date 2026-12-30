// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dragon", label: "Dragon", group: "Tales & fantasy", story: "Breathes fire", color: "#2FC274", accent: "#FF8A3D",
  body: "creature", size: 6,
  glass: { front: ["dragon"], back: ["fire", "spikes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="fire">
    <path class="sh" d="M14 30 C8 28 3 32 3 38 C7 36 8 38 8 42 C12 42 16 38 17 34 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14 30 C8 28 3 32 3 38 C7 36 8 38 8 42 C12 42 16 38 17 34 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="dragon">
    <path class="sh" d="M20 9 L17 2.6 L27 7 C35 7 42 13 42 22 V44.4 H22 C22 37 27 34 25 30 L16 32 A5 5 0 0 1 10 27 V24 C10 19 14 18 18 16 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M20 9 L17 2.6 L27 7 C35 7 42 13 42 22 V44.4 H22 C22 37 27 34 25 30 L16 32 A5 5 0 0 1 10 27 V24 C10 19 14 18 18 16 Z" fill="#2FC274"/>
    <path d="M35 20 L35 38" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="23" cy="16.6" r="2.2" fill="#fff"/>
    <circle cx="14.4" cy="25" r="1.5" fill="#fff"/>
    </g>
    <g data-part="spikes">
    <path class="sh" d="M38 10 L45 9 L42.6 16 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M38 10 L45 9 L42.6 16 Z" fill="#FF8A3D"/>
    <path class="sh" d="M42 20 L46 23 L42 28 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M42 20 L46 23 L42 28 Z" fill="#FF8A3D"/>
    <path class="sh" d="M42 31 L46 34 L42 39 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M42 31 L46 34 L42 39 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="fire">
    <path class="gap" d="M14 30 C8 28 3 32 3 38 C7 36 8 38 8 42 C12 42 16 38 17 34 Z"/>
    <path d="M14 30 C8 28 3 32 3 38 C7 36 8 38 8 42 C12 42 16 38 17 34 Z"/>
    </g>
    <g data-part="dragon">
    <path class="gap" d="M20 9 L17 2.6 L27 7 C35 7 42 13 42 22 V44.4 H22 C22 37 27 34 25 30 L16 32 A5 5 0 0 1 10 27 V24 C10 19 14 18 18 16 Z"/>
    <path d="M20 9 L17 2.6 L27 7 C35 7 42 13 42 22 V44.4 H22 C22 37 27 34 25 30 L16 32 A5 5 0 0 1 10 27 V24 C10 19 14 18 18 16 Z"/>
    <path class="ko" d="M34.87 20 Q33.27 20 33.27 21.6 L33.27 36.4 Q33.27 38 34.87 38 L35.13 38 Q36.73 38 36.73 36.4 L36.73 21.6 Q36.73 20 35.13 20 Z"/>
    <circle class="ko" cx="23" cy="16.6" r="2.2"/>
    <circle class="ko" cx="14.4" cy="25" r="1.5"/>
    </g>
    <g data-part="spikes">
    <path class="gap" d="M38 10 L45 9 L42.6 16 Z"/>
    <path d="M38 10 L45 9 L42.6 16 Z"/>
    <path class="gap" d="M42 20 L46 23 L42 28 Z"/>
    <path d="M42 20 L46 23 L42 28 Z"/>
    <path class="gap" d="M42 31 L46 34 L42 39 Z"/>
    <path d="M42 31 L46 34 L42 39 Z"/>
    </g>`,
  line: `
    <g data-part="fire">
    <path class="s ac" d="M14 30 C8 28 3 32 3 38 C7 36 8 38 8 42 C12 42 16 38 17 34 Z"/>
    </g>
    <g data-part="dragon">
    <path class="s" d="M20 9 L17 2.6 L27 7 C35 7 42 13 42 22 V44.4 H22 C22 37 27 34 25 30 L16 32 A5 5 0 0 1 10 27 V24 C10 19 14 18 18 16 Z"/>
    <path d="M35 20 L35 38"/>
    <circle class="dot" cx="23" cy="16.6" r="1.87"/>
    <circle class="dot" cx="14.4" cy="25" r="1.3"/>
    </g>
    <g data-part="spikes">
    <path class="s ac" d="M38 10 L45 9 L42.6 16 Z"/>
    <path class="s ac" d="M42 20 L46 23 L42 28 Z"/>
    <path class="s ac" d="M42 31 L46 34 L42 39 Z"/>
    </g>`,
  pen: { 1: [14.6, 7.4] },
  parts: { fire: null, dragon: null, spikes: null },
  motion: [
    { verb: "slide", part: "fire", by: [-2.4, 0], hold: 50, sfx: "roar" },
    { verb: "ring", part: "dragon", pivot: [32, 44], amp: 4, cycles: 2, tone: "none", sfx: "none" },
    { verb: "ring", part: "spikes", pivot: [32, 44], amp: 4, cycles: 2, tone: "none", sfx: "none" },
  ],
};
