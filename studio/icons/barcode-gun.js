// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "barcode-gun", label: "Barcode gun", group: "Stock & sales", story: "Aim for the stripes", color: "#8B5CF6", accent: "#FF8A3D",
  body: "plastic", size: 1,
  glass: { front: ["beam", "gun", "trigger"], back: [], top: ["line"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="beam">
    <path class="sh" d="M4.3 27 A1.7 1.7 0 0 1 7.7 27 L7.7 42 A1.7 1.7 0 0 1 4.3 42 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M4.3 27 A1.7 1.7 0 0 1 7.7 27 L7.7 42 A1.7 1.7 0 0 1 4.3 42 Z" fill="#26315C"/>
    <path class="sh" d="M10.7 27 A1.7 1.7 0 0 1 14.1 27 L14.1 42 A1.7 1.7 0 0 1 10.7 42 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M10.7 27 A1.7 1.7 0 0 1 14.1 27 L14.1 42 A1.7 1.7 0 0 1 10.7 42 Z" fill="#26315C"/>
    <path class="sh" d="M17.1 27 A1.7 1.7 0 0 1 20.5 27 L20.5 42 A1.7 1.7 0 0 1 17.1 42 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M17.1 27 A1.7 1.7 0 0 1 20.5 27 L20.5 42 A1.7 1.7 0 0 1 17.1 42 Z" fill="#26315C"/>
    </g>
    <g data-part="gun">
    <path class="sh" d="M8 6 H38 A6 6 0 0 1 44 12 V14 A6 6 0 0 1 38 20 H8 A3 3 0 0 1 5 17 V9 A3 3 0 0 1 8 6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M8 6 H38 A6 6 0 0 1 44 12 V14 A6 6 0 0 1 38 20 H8 A3 3 0 0 1 5 17 V9 A3 3 0 0 1 8 6 Z" fill="#8B5CF6"/>
    <path class="sh" d="M27 19 H40 L44 40 A3.6 3.6 0 0 1 40.4 44.4 H33.6 A3.6 3.6 0 0 1 30 41.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M27 19 H40 L44 40 A3.6 3.6 0 0 1 40.4 44.4 H33.6 A3.6 3.6 0 0 1 30 41.6 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="trigger">
    <path class="sh" d="M22.05 21.45 A2 2 0 0 1 25.95 20.55 L27.35 26.55 A2 2 0 0 1 23.45 27.45 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22.05 21.45 A2 2 0 0 1 25.95 20.55 L27.35 26.55 A2 2 0 0 1 23.45 27.45 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="line">
    <path d="M12 13 L22 13" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="beam">
    <path class="gap" d="M4.3 27 A1.7 1.7 0 0 1 7.7 27 L7.7 42 A1.7 1.7 0 0 1 4.3 42 Z"/>
    <path d="M4.3 27 A1.7 1.7 0 0 1 7.7 27 L7.7 42 A1.7 1.7 0 0 1 4.3 42 Z"/>
    <path class="gap" d="M10.7 27 A1.7 1.7 0 0 1 14.1 27 L14.1 42 A1.7 1.7 0 0 1 10.7 42 Z"/>
    <path d="M10.7 27 A1.7 1.7 0 0 1 14.1 27 L14.1 42 A1.7 1.7 0 0 1 10.7 42 Z"/>
    <path class="gap" d="M17.1 27 A1.7 1.7 0 0 1 20.5 27 L20.5 42 A1.7 1.7 0 0 1 17.1 42 Z"/>
    <path d="M17.1 27 A1.7 1.7 0 0 1 20.5 27 L20.5 42 A1.7 1.7 0 0 1 17.1 42 Z"/>
    </g>
    <g data-part="gun">
    <path class="gap" d="M8 6 H38 A6 6 0 0 1 44 12 V14 A6 6 0 0 1 38 20 H8 A3 3 0 0 1 5 17 V9 A3 3 0 0 1 8 6 Z"/>
    <path d="M8 6 H38 A6 6 0 0 1 44 12 V14 A6 6 0 0 1 38 20 H8 A3 3 0 0 1 5 17 V9 A3 3 0 0 1 8 6 Z"/>
    <path class="gap" d="M27 19 H40 L44 40 A3.6 3.6 0 0 1 40.4 44.4 H33.6 A3.6 3.6 0 0 1 30 41.6 Z"/>
    <path d="M27 19 H40 L44 40 A3.6 3.6 0 0 1 40.4 44.4 H33.6 A3.6 3.6 0 0 1 30 41.6 Z"/>
    </g>
    <g data-part="trigger">
    <path class="gap" d="M22.05 21.45 A2 2 0 0 1 25.95 20.55 L27.35 26.55 A2 2 0 0 1 23.45 27.45 Z"/>
    <path d="M22.05 21.45 A2 2 0 0 1 25.95 20.55 L27.35 26.55 A2 2 0 0 1 23.45 27.45 Z"/>
    </g>
    <g data-part="line">
    <path class="ko" d="M12 13.14 Q12 14.84 13.7 14.84 L20.3 14.84 Q22 14.84 22 13.14 L22 12.86 Q22 11.16 20.3 11.16 L13.7 11.16 Q12 11.16 12 12.86 Z"/>
    </g>`,
  line: `
    <g data-part="beam">
    <path class="s ac" d="M4.3 27 A1.7 1.7 0 0 1 7.7 27 L7.7 42 A1.7 1.7 0 0 1 4.3 42 Z"/>
    <path class="s ac" d="M10.7 27 A1.7 1.7 0 0 1 14.1 27 L14.1 42 A1.7 1.7 0 0 1 10.7 42 Z"/>
    <path class="s ac" d="M17.1 27 A1.7 1.7 0 0 1 20.5 27 L20.5 42 A1.7 1.7 0 0 1 17.1 42 Z"/>
    </g>
    <g data-part="gun">
    <path class="s" d="M8 6 H38 A6 6 0 0 1 44 12 V14 A6 6 0 0 1 38 20 H8 A3 3 0 0 1 5 17 V9 A3 3 0 0 1 8 6 Z"/>
    <path class="s" d="M27 19 H40 L44 40 A3.6 3.6 0 0 1 40.4 44.4 H33.6 A3.6 3.6 0 0 1 30 41.6 Z"/>
    </g>
    <g data-part="trigger">
    <path class="s ac" d="M22.05 21.45 A2 2 0 0 1 25.95 20.55 L27.35 26.55 A2 2 0 0 1 23.45 27.45 Z"/>
    </g>
    <g data-part="line">
    <path d="M12 13 L22 13"/>
    </g>`,
  pen: { 0: "M6 26.8 L6 42.2", 1: "M12.4 26.8 L12.4 42.2", 2: "M18.8 26.8 L18.8 42.2", 3: [21.2, 6.9], 4: [21.2, 6.2], 5: "M23.89 20.51 L25.51 27.49" },
  parts: { beam: null, gun: null, trigger: null, line: null },
  motion: [
    { verb: "press", part: "gun", depth: 1.6, sfx: "level" },
  ],
};
