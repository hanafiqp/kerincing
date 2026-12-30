// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "artboard", label: "Artboard", group: "Drawing tools", story: "Page drops between its marks", color: "#16B8C4", accent: "#4B5BD6",
  body: "paper", size: 0.9,
  glass: { front: ["sheet"], back: ["marks"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="marks">
    <path class="sh" d="M10 3.6 A2 2 0 0 1 14 3.6 L14 44.4 A2 2 0 0 1 10 44.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M10 3.6 A2 2 0 0 1 14 3.6 L14 44.4 A2 2 0 0 1 10 44.4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M34 3.6 A2 2 0 0 1 38 3.6 L38 44.4 A2 2 0 0 1 34 44.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M34 3.6 A2 2 0 0 1 38 3.6 L38 44.4 A2 2 0 0 1 34 44.4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M3.6 14 A2 2 0 0 1 3.6 10 L44.4 10 A2 2 0 0 1 44.4 14 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M3.6 14 A2 2 0 0 1 3.6 10 L44.4 10 A2 2 0 0 1 44.4 14 Z" fill="#4B5BD6"/>
    <path class="sh" d="M3.6 38 A2 2 0 0 1 3.6 34 L44.4 34 A2 2 0 0 1 44.4 38 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M3.6 38 A2 2 0 0 1 3.6 34 L44.4 34 A2 2 0 0 1 44.4 38 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="sheet">
    <path class="sh" d="M15 12 H33 A3 3 0 0 1 36 15 V33 A3 3 0 0 1 33 36 H15 A3 3 0 0 1 12 33 V15 A3 3 0 0 1 15 12 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M15 12 H33 A3 3 0 0 1 36 15 V33 A3 3 0 0 1 33 36 H15 A3 3 0 0 1 12 33 V15 A3 3 0 0 1 15 12 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="marks">
    <path class="gap" d="M10 3.6 A2 2 0 0 1 14 3.6 L14 44.4 A2 2 0 0 1 10 44.4 Z"/>
    <path d="M10 3.6 A2 2 0 0 1 14 3.6 L14 44.4 A2 2 0 0 1 10 44.4 Z"/>
    <path class="gap" d="M34 3.6 A2 2 0 0 1 38 3.6 L38 44.4 A2 2 0 0 1 34 44.4 Z"/>
    <path d="M34 3.6 A2 2 0 0 1 38 3.6 L38 44.4 A2 2 0 0 1 34 44.4 Z"/>
    <path class="gap" d="M3.6 14 A2 2 0 0 1 3.6 10 L44.4 10 A2 2 0 0 1 44.4 14 Z"/>
    <path d="M3.6 14 A2 2 0 0 1 3.6 10 L44.4 10 A2 2 0 0 1 44.4 14 Z"/>
    <path class="gap" d="M3.6 38 A2 2 0 0 1 3.6 34 L44.4 34 A2 2 0 0 1 44.4 38 Z"/>
    <path d="M3.6 38 A2 2 0 0 1 3.6 34 L44.4 34 A2 2 0 0 1 44.4 38 Z"/>
    </g>
    <g data-part="sheet">
    <path class="gap" d="M15 12 H33 A3 3 0 0 1 36 15 V33 A3 3 0 0 1 33 36 H15 A3 3 0 0 1 12 33 V15 A3 3 0 0 1 15 12 Z"/>
    <path d="M15 12 H33 A3 3 0 0 1 36 15 V33 A3 3 0 0 1 33 36 H15 A3 3 0 0 1 12 33 V15 A3 3 0 0 1 15 12 Z"/>
    </g>`,
  line: `
    <g data-part="marks">
    <path class="s ac" d="M10 3.6 A2 2 0 0 1 14 3.6 L14 44.4 A2 2 0 0 1 10 44.4 Z"/>
    <path class="s ac" d="M34 3.6 A2 2 0 0 1 38 3.6 L38 44.4 A2 2 0 0 1 34 44.4 Z"/>
    <path class="s ac" d="M3.6 14 A2 2 0 0 1 3.6 10 L44.4 10 A2 2 0 0 1 44.4 14 Z"/>
    <path class="s ac" d="M3.6 38 A2 2 0 0 1 3.6 34 L44.4 34 A2 2 0 0 1 44.4 38 Z"/>
    </g>
    <g data-part="sheet">
    <path class="s" d="M15 12 H33 A3 3 0 0 1 36 15 V33 A3 3 0 0 1 33 36 H15 A3 3 0 0 1 12 33 V15 A3 3 0 0 1 15 12 Z"/>
    </g>`,
  pen: { 0: "M12 3.1 L12 44.9", 1: "M36 3.1 L36 44.9", 2: "M3.1 12 L44.9 12", 3: "M3.1 36 L44.9 36" },
  parts: { marks: null, sheet: null },
  motion: [
    { verb: "pop", part: "sheet", scale: 1.1, sfx: "rustle" },
  ],
};
