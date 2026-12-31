// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-box-top-left", label: "Text box top left", group: "Align & justify", story: "Text moves to the top left", color: "#5B7CFF", accent: "#FFC04D",
  body: "ui", size: 0.8,
  glass: { front: ["box"], back: [], top: ["text"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="text">
    <path class="sh" d="M12 10 H26 A2 2 0 0 1 28 12 V12.4 A2 2 0 0 1 26 14.4 H12 A2 2 0 0 1 10 12.4 V12 A2 2 0 0 1 12 10 Z" fill="#c19345" transform="translate(0 1.6)"/>
    <path d="M12 10 H26 A2 2 0 0 1 28 12 V12.4 A2 2 0 0 1 26 14.4 H12 A2 2 0 0 1 10 12.4 V12 A2 2 0 0 1 12 10 Z" fill="#FFC04D"/>
    <path class="sh" d="M12 16.8 H20 A2 2 0 0 1 22 18.8 V19.2 A2 2 0 0 1 20 21.2 H12 A2 2 0 0 1 10 19.2 V18.8 A2 2 0 0 1 12 16.8 Z" fill="#c19345" transform="translate(0 1.6)"/>
    <path d="M12 16.8 H20 A2 2 0 0 1 22 18.8 V19.2 A2 2 0 0 1 20 21.2 H12 A2 2 0 0 1 10 19.2 V18.8 A2 2 0 0 1 12 16.8 Z" fill="#FFC04D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="gap" d="M12 10 H26 A2 2 0 0 1 28 12 V12.4 A2 2 0 0 1 26 14.4 H12 A2 2 0 0 1 10 12.4 V12 A2 2 0 0 1 12 10 Z"/>
    <path d="M12 10 H26 A2 2 0 0 1 28 12 V12.4 A2 2 0 0 1 26 14.4 H12 A2 2 0 0 1 10 12.4 V12 A2 2 0 0 1 12 10 Z"/>
    <path class="gap" d="M12 16.8 H20 A2 2 0 0 1 22 18.8 V19.2 A2 2 0 0 1 20 21.2 H12 A2 2 0 0 1 10 19.2 V18.8 A2 2 0 0 1 12 16.8 Z"/>
    <path d="M12 16.8 H20 A2 2 0 0 1 22 18.8 V19.2 A2 2 0 0 1 20 21.2 H12 A2 2 0 0 1 10 19.2 V18.8 A2 2 0 0 1 12 16.8 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="s ac" d="M12 10 H26 A2 2 0 0 1 28 12 V12.4 A2 2 0 0 1 26 14.4 H12 A2 2 0 0 1 10 12.4 V12 A2 2 0 0 1 12 10 Z"/>
    <path class="s ac" d="M12 16.8 H20 A2 2 0 0 1 22 18.8 V19.2 A2 2 0 0 1 20 21.2 H12 A2 2 0 0 1 10 19.2 V18.8 A2 2 0 0 1 12 16.8 Z"/>
    </g>`,
  pen: { 0: [38.6, 7.4], 1: "M26.7 12.2 L11.3 12.2", 2: "M20.7 19 L11.3 19" },
  parts: { box: null, text: null },
  motion: [
    { verb: "slide", part: "text", by: [-2, -2], hold: 100, sfx: "latch" },
  ],
};
