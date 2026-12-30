// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "holy-book", label: "Holy book", group: "Faith", story: "Opens to a verse", color: "#2FC274",
  body: "paper", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="book">
    <path class="sh" d="M10 3.6 H36 A4 4 0 0 1 40 7.6 V44.4 H12 A5 5 0 0 1 7 39.4 V6.6 A3 3 0 0 1 10 3.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 3.6 H36 A4 4 0 0 1 40 7.6 V44.4 H12 A5 5 0 0 1 7 39.4 V6.6 A3 3 0 0 1 10 3.6 Z" fill="#2FC274"/>
    <path d="M12 37 L39 37" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M23.6 10.6 L26.07 15.6 L31.59 16.4 L27.59 20.3 L28.54 25.8 L23.6 23.2 L18.66 25.8 L19.61 20.3 L15.61 16.4 L21.13 15.6 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="book">
    <path class="gap" d="M10 3.6 H36 A4 4 0 0 1 40 7.6 V44.4 H12 A5 5 0 0 1 7 39.4 V6.6 A3 3 0 0 1 10 3.6 Z"/>
    <path d="M10 3.6 H36 A4 4 0 0 1 40 7.6 V44.4 H12 A5 5 0 0 1 7 39.4 V6.6 A3 3 0 0 1 10 3.6 Z"/>
    <path class="ko" d="M12 37.12 Q12 38.62 13.5 38.62 L37.5 38.62 Q39 38.62 39 37.12 L39 36.88 Q39 35.38 37.5 35.38 L13.5 35.38 Q12 35.38 12 36.88 Z"/>
    <path class="ko" d="M23.6 10.6 L26.07 15.6 L31.59 16.4 L27.59 20.3 L28.54 25.8 L23.6 23.2 L18.66 25.8 L19.61 20.3 L15.61 16.4 L21.13 15.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="book">
    <path class="s" d="M10 3.6 H36 A4 4 0 0 1 40 7.6 V44.4 H12 A5 5 0 0 1 7 39.4 V6.6 A3 3 0 0 1 10 3.6 Z"/>
    <path d="M12 37 L39 37"/>
    <path class="s lt" d="M23.6 10.6 L26.07 15.6 L31.59 16.4 L27.59 20.3 L28.54 25.8 L23.6 23.2 L18.66 25.8 L19.61 20.3 L15.61 16.4 L21.13 15.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [33.8, 7.4] },
  parts: { all: null, book: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "rustle" },
  ],
};
