// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "kiwi", label: "Kiwi", group: "Fruits & vegetables", story: "Slices open", color: "#7DBB3C", accent: "#8A5636",
  body: "food", size: 0.1,
  glass: { front: ["flesh"], back: ["skin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="skin">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#8A5636"/>
    </g>
    <g data-part="flesh">
    <path class="sh" d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z" fill="#619039" transform="translate(0 1.6)"/>
    <path d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z" fill="#7DBB3C"/>
    <path d="M19.4 24 A4.6 4.6 0 1 0 28.6 24 A4.6 4.6 0 1 0 19.4 24 Z" fill="#e2f0d4"/>
    <circle cx="33.02" cy="27.28" r="1.5" fill="#26351B"/>
    <circle cx="28.06" cy="32.7" r="1.5" fill="#26351B"/>
    <circle cx="20.72" cy="33.02" r="1.5" fill="#26351B"/>
    <circle cx="15.3" cy="28.06" r="1.5" fill="#26351B"/>
    <circle cx="14.98" cy="20.72" r="1.5" fill="#26351B"/>
    <circle cx="19.94" cy="15.3" r="1.5" fill="#26351B"/>
    <circle cx="27.28" cy="14.98" r="1.5" fill="#26351B"/>
    <circle cx="32.7" cy="19.94" r="1.5" fill="#26351B"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="skin">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="flesh">
    <path class="gap" d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z"/>
    <path d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z"/>
    <path class="ko" d="M19.4 24 A4.6 4.6 0 1 0 28.6 24 A4.6 4.6 0 1 0 19.4 24 Z"/>
    <circle class="ko" cx="33.02" cy="27.28" r="1.5"/>
    <circle class="ko" cx="28.06" cy="32.7" r="1.5"/>
    <circle class="ko" cx="20.72" cy="33.02" r="1.5"/>
    <circle class="ko" cx="15.3" cy="28.06" r="1.5"/>
    <circle class="ko" cx="14.98" cy="20.72" r="1.5"/>
    <circle class="ko" cx="19.94" cy="15.3" r="1.5"/>
    <circle class="ko" cx="27.28" cy="14.98" r="1.5"/>
    <circle class="ko" cx="32.7" cy="19.94" r="1.5"/>
    </g>`,
  line: `
    <g data-part="skin">
    <path class="s ac" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="flesh">
    <path class="s" d="M8.4 24 A15.6 15.6 0 1 0 39.6 24 A15.6 15.6 0 1 0 8.4 24 Z"/>
    <path class="s lt" d="M19.4 24 A4.6 4.6 0 1 0 28.6 24 A4.6 4.6 0 1 0 19.4 24 Z"/>
    <circle class="dot" cx="33.02" cy="27.28" r="1.3"/>
    <circle class="dot" cx="28.06" cy="32.7" r="1.3"/>
    <circle class="dot" cx="20.72" cy="33.02" r="1.3"/>
    <circle class="dot" cx="15.3" cy="28.06" r="1.3"/>
    <circle class="dot" cx="14.98" cy="20.72" r="1.3"/>
    <circle class="dot" cx="19.94" cy="15.3" r="1.3"/>
    <circle class="dot" cx="27.28" cy="14.98" r="1.3"/>
    <circle class="dot" cx="32.7" cy="19.94" r="1.3"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { skin: null, flesh: null },
  motion: [
    { verb: "spin", part: "flesh", pivot: [24, 24], turns: 0.5, duration: 800, sfx: "snip" },
  ],
};
