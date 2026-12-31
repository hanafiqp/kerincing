// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-box-bottom-left", label: "Text box bottom left", group: "Align & justify", story: "Text moves to the bottom left", color: "#3F9BFF", accent: "#FFC04D",
  body: "ui", size: 0.8,
  glass: { front: ["box"], back: [], top: ["text"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#3F9BFF"/>
    </g>
    <g data-part="text">
    <path class="sh" d="M12 28 H26 A2 2 0 0 1 28 30 V30.4 A2 2 0 0 1 26 32.4 H12 A2 2 0 0 1 10 30.4 V30 A2 2 0 0 1 12 28 Z" fill="#c19345" transform="translate(0 1.6)"/>
    <path d="M12 28 H26 A2 2 0 0 1 28 30 V30.4 A2 2 0 0 1 26 32.4 H12 A2 2 0 0 1 10 30.4 V30 A2 2 0 0 1 12 28 Z" fill="#FFC04D"/>
    <path class="sh" d="M12 34.8 H20 A2 2 0 0 1 22 36.8 V37.2 A2 2 0 0 1 20 39.2 H12 A2 2 0 0 1 10 37.2 V36.8 A2 2 0 0 1 12 34.8 Z" fill="#c19345" transform="translate(0 1.6)"/>
    <path d="M12 34.8 H20 A2 2 0 0 1 22 36.8 V37.2 A2 2 0 0 1 20 39.2 H12 A2 2 0 0 1 10 37.2 V36.8 A2 2 0 0 1 12 34.8 Z" fill="#FFC04D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="gap" d="M12 28 H26 A2 2 0 0 1 28 30 V30.4 A2 2 0 0 1 26 32.4 H12 A2 2 0 0 1 10 30.4 V30 A2 2 0 0 1 12 28 Z"/>
    <path d="M12 28 H26 A2 2 0 0 1 28 30 V30.4 A2 2 0 0 1 26 32.4 H12 A2 2 0 0 1 10 30.4 V30 A2 2 0 0 1 12 28 Z"/>
    <path class="gap" d="M12 34.8 H20 A2 2 0 0 1 22 36.8 V37.2 A2 2 0 0 1 20 39.2 H12 A2 2 0 0 1 10 37.2 V36.8 A2 2 0 0 1 12 34.8 Z"/>
    <path d="M12 34.8 H20 A2 2 0 0 1 22 36.8 V37.2 A2 2 0 0 1 20 39.2 H12 A2 2 0 0 1 10 37.2 V36.8 A2 2 0 0 1 12 34.8 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="s ac" d="M12 28 H26 A2 2 0 0 1 28 30 V30.4 A2 2 0 0 1 26 32.4 H12 A2 2 0 0 1 10 30.4 V30 A2 2 0 0 1 12 28 Z"/>
    <path class="s ac" d="M12 34.8 H20 A2 2 0 0 1 22 36.8 V37.2 A2 2 0 0 1 20 39.2 H12 A2 2 0 0 1 10 37.2 V36.8 A2 2 0 0 1 12 34.8 Z"/>
    </g>`,
  pen: { 0: [38.6, 7.4], 1: "M26.7 30.2 L11.3 30.2", 2: "M20.7 37 L11.3 37" },
  parts: { box: null, text: null },
  motion: [
    { verb: "slide", part: "text", by: [-2, 2], hold: 100, sfx: "latch" },
  ],
};
