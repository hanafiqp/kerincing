// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crocodile", label: "Crocodile", group: "Wild animals", story: "Snaps its jaws", color: "#3FA85A", accent: "#7DCB6B",
  body: "creature", size: 4,
  glass: { front: ["top"], back: ["low", "teeth"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M4 30 H32 L36 36 H44 V38 A5 5 0 0 1 39 43 H12 C7 43 4 38 4 30 Z" fill="#619b5c" transform="translate(0 1.6)"/>
    <path d="M4 30 H32 L36 36 H44 V38 A5 5 0 0 1 39 43 H12 C7 43 4 38 4 30 Z" fill="#7DCB6B"/>
    </g>
    <g data-part="teeth">
    <path class="sh" d="M7 23 L10 30.6 L13 23 L16 30.6 L19 23 L22 30.6 L25 23 L28 30.6 L31 23 Z" fill="#99a4ba" transform="translate(0 1.6)"/>
    <path d="M7 23 L10 30.6 L13 23 L16 30.6 L19 23 L22 30.6 L25 23 L28 30.6 L31 23 Z" fill="#C9D6EA"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M3.6 20 A5 5 0 0 1 8.6 15 C16 15 21 16 25 12.4 C25.6 6 36 6 36.6 12.4 C42 14 44.4 19 44.4 25 V34 H36 L32 25 H7 A3.4 3.4 0 0 1 3.6 21.6 Z" fill="#33824f" transform="translate(0 1.6)"/>
    <path d="M3.6 20 A5 5 0 0 1 8.6 15 C16 15 21 16 25 12.4 C25.6 6 36 6 36.6 12.4 C42 14 44.4 19 44.4 25 V34 H36 L32 25 H7 A3.4 3.4 0 0 1 3.6 21.6 Z" fill="#3FA85A"/>
    <circle cx="31" cy="12.6" r="2" fill="#33824f"/>
    <circle cx="9" cy="19.4" r="1.5" fill="#33824f"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="low">
    <path class="gap" d="M4 30 H32 L36 36 H44 V38 A5 5 0 0 1 39 43 H12 C7 43 4 38 4 30 Z"/>
    <path d="M4 30 H32 L36 36 H44 V38 A5 5 0 0 1 39 43 H12 C7 43 4 38 4 30 Z"/>
    </g>
    <g data-part="teeth">
    <path class="gap" d="M7 23 L10 30.6 L13 23 L16 30.6 L19 23 L22 30.6 L25 23 L28 30.6 L31 23 Z"/>
    <path d="M7 23 L10 30.6 L13 23 L16 30.6 L19 23 L22 30.6 L25 23 L28 30.6 L31 23 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M3.6 20 A5 5 0 0 1 8.6 15 C16 15 21 16 25 12.4 C25.6 6 36 6 36.6 12.4 C42 14 44.4 19 44.4 25 V34 H36 L32 25 H7 A3.4 3.4 0 0 1 3.6 21.6 Z"/>
    <path d="M3.6 20 A5 5 0 0 1 8.6 15 C16 15 21 16 25 12.4 C25.6 6 36 6 36.6 12.4 C42 14 44.4 19 44.4 25 V34 H36 L32 25 H7 A3.4 3.4 0 0 1 3.6 21.6 Z"/>
    <circle class="ko" cx="31" cy="12.6" r="2"/>
    <circle class="ko" cx="9" cy="19.4" r="1.5"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M4 30 H32 L36 36 H44 V38 A5 5 0 0 1 39 43 H12 C7 43 4 38 4 30 Z"/>
    </g>
    <g data-part="teeth">
    <path class="s ac" d="M7 23 L10 30.6 L13 23 L16 30.6 L19 23 L22 30.6 L25 23 L28 30.6 L31 23 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M3.6 20 A5 5 0 0 1 8.6 15 C16 15 21 16 25 12.4 C25.6 6 36 6 36.6 12.4 C42 14 44.4 19 44.4 25 V34 H36 L32 25 H7 A3.4 3.4 0 0 1 3.6 21.6 Z"/>
    <circle class="dot" cx="31" cy="12.6" r="1.7"/>
    <circle class="dot" cx="9" cy="19.4" r="1.3"/>
    </g>`,
  pen: { 0: [54.8, 6.9], 2: [45.2, 7.4] },
  parts: { low: null, teeth: null, top: null },
  motion: [
    { verb: "ring", part: "top", pivot: [40, 32], amp: -9, cycles: 1, tone: "none", sfx: "chop" },
    { verb: "press", part: "low", depth: 1.4, sfx: "none", delay: 100 },
  ],
};
