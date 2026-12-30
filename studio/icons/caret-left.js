// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "caret-left", label: "Caret left", group: "Basic arrows", story: "Caret taps left", color: "#FFC21F",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="caret">
    <path class="sh" d="M12.07 26.9 Q8 24 12.07 21.1 L33.12 6.08 Q38 2.6 38 8.6 L38 39.4 Q38 45.4 33.12 41.92 Z" fill="#c19523" transform="translate(0 1.6)"/>
    <path d="M12.07 26.9 Q8 24 12.07 21.1 L33.12 6.08 Q38 2.6 38 8.6 L38 39.4 Q38 45.4 33.12 41.92 Z" fill="#FFC21F"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="caret">
    <path class="gap" d="M12.07 26.9 Q8 24 12.07 21.1 L33.12 6.08 Q38 2.6 38 8.6 L38 39.4 Q38 45.4 33.12 41.92 Z"/>
    <path d="M12.07 26.9 Q8 24 12.07 21.1 L33.12 6.08 Q38 2.6 38 8.6 L38 39.4 Q38 45.4 33.12 41.92 Z"/>
    </g>`,
  line: `
    <g data-part="caret">
    <path class="s" d="M12.07 26.9 Q8 24 12.07 21.1 L33.12 6.08 Q38 2.6 38 8.6 L38 39.4 Q38 45.4 33.12 41.92 Z"/>
    </g>`,
  pen: { 0: [42.2, 7.3] },
  parts: { caret: null },
  motion: [
    { verb: "slide", part: "caret", by: [-3.4, 0], hold: 50, sfx: "step" },
  ],
};
