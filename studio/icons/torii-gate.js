// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "torii-gate", label: "Torii gate", group: "Buildings", story: "Step through", color: "#FF5263", accent: "#4B5BD6",
  body: "wood", size: 3,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M11.2 13 H13.6 A1.8 1.8 0 0 1 15.4 14.8 V42.6 A1.8 1.8 0 0 1 13.6 44.4 H11.2 A1.8 1.8 0 0 1 9.4 42.6 V14.8 A1.8 1.8 0 0 1 11.2 13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11.2 13 H13.6 A1.8 1.8 0 0 1 15.4 14.8 V42.6 A1.8 1.8 0 0 1 13.6 44.4 H11.2 A1.8 1.8 0 0 1 9.4 42.6 V14.8 A1.8 1.8 0 0 1 11.2 13 Z" fill="#FF5263"/>
    <path class="sh" d="M34.4 13 H36.8 A1.8 1.8 0 0 1 38.6 14.8 V42.6 A1.8 1.8 0 0 1 36.8 44.4 H34.4 A1.8 1.8 0 0 1 32.6 42.6 V14.8 A1.8 1.8 0 0 1 34.4 13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M34.4 13 H36.8 A1.8 1.8 0 0 1 38.6 14.8 V42.6 A1.8 1.8 0 0 1 36.8 44.4 H34.4 A1.8 1.8 0 0 1 32.6 42.6 V14.8 A1.8 1.8 0 0 1 34.4 13 Z" fill="#FF5263"/>
    <path class="sh" d="M8.4 18 H39.6 A1.8 1.8 0 0 1 41.4 19.8 V21.6 A1.8 1.8 0 0 1 39.6 23.4 H8.4 A1.8 1.8 0 0 1 6.6 21.6 V19.8 A1.8 1.8 0 0 1 8.4 18 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M8.4 18 H39.6 A1.8 1.8 0 0 1 41.4 19.8 V21.6 A1.8 1.8 0 0 1 39.6 23.4 H8.4 A1.8 1.8 0 0 1 6.6 21.6 V19.8 A1.8 1.8 0 0 1 8.4 18 Z" fill="#FF5263"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M3 4 C16 7.4 32 7.4 45 4 L43 13.4 H5 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M3 4 C16 7.4 32 7.4 45 4 L43 13.4 H5 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M11.2 13 H13.6 A1.8 1.8 0 0 1 15.4 14.8 V42.6 A1.8 1.8 0 0 1 13.6 44.4 H11.2 A1.8 1.8 0 0 1 9.4 42.6 V14.8 A1.8 1.8 0 0 1 11.2 13 Z"/>
    <path d="M11.2 13 H13.6 A1.8 1.8 0 0 1 15.4 14.8 V42.6 A1.8 1.8 0 0 1 13.6 44.4 H11.2 A1.8 1.8 0 0 1 9.4 42.6 V14.8 A1.8 1.8 0 0 1 11.2 13 Z"/>
    <path class="gap" d="M34.4 13 H36.8 A1.8 1.8 0 0 1 38.6 14.8 V42.6 A1.8 1.8 0 0 1 36.8 44.4 H34.4 A1.8 1.8 0 0 1 32.6 42.6 V14.8 A1.8 1.8 0 0 1 34.4 13 Z"/>
    <path d="M34.4 13 H36.8 A1.8 1.8 0 0 1 38.6 14.8 V42.6 A1.8 1.8 0 0 1 36.8 44.4 H34.4 A1.8 1.8 0 0 1 32.6 42.6 V14.8 A1.8 1.8 0 0 1 34.4 13 Z"/>
    <path class="gap" d="M8.4 18 H39.6 A1.8 1.8 0 0 1 41.4 19.8 V21.6 A1.8 1.8 0 0 1 39.6 23.4 H8.4 A1.8 1.8 0 0 1 6.6 21.6 V19.8 A1.8 1.8 0 0 1 8.4 18 Z"/>
    <path d="M8.4 18 H39.6 A1.8 1.8 0 0 1 41.4 19.8 V21.6 A1.8 1.8 0 0 1 39.6 23.4 H8.4 A1.8 1.8 0 0 1 6.6 21.6 V19.8 A1.8 1.8 0 0 1 8.4 18 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M3 4 C16 7.4 32 7.4 45 4 L43 13.4 H5 Z"/>
    <path d="M3 4 C16 7.4 32 7.4 45 4 L43 13.4 H5 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M11.2 13 H13.6 A1.8 1.8 0 0 1 15.4 14.8 V42.6 A1.8 1.8 0 0 1 13.6 44.4 H11.2 A1.8 1.8 0 0 1 9.4 42.6 V14.8 A1.8 1.8 0 0 1 11.2 13 Z"/>
    <path class="s" d="M34.4 13 H36.8 A1.8 1.8 0 0 1 38.6 14.8 V42.6 A1.8 1.8 0 0 1 36.8 44.4 H34.4 A1.8 1.8 0 0 1 32.6 42.6 V14.8 A1.8 1.8 0 0 1 34.4 13 Z"/>
    <path class="s" d="M8.4 18 H39.6 A1.8 1.8 0 0 1 41.4 19.8 V21.6 A1.8 1.8 0 0 1 39.6 23.4 H8.4 A1.8 1.8 0 0 1 6.6 21.6 V19.8 A1.8 1.8 0 0 1 8.4 18 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M3 4 C16 7.4 32 7.4 45 4 L43 13.4 H5 Z"/>
    </g>`,
  pen: { 0: "M12.4 14.3 L12.4 43.1", 1: "M35.6 14.3 L35.6 43.1", 2: "M7.9 20.7 L40.1 20.7", 3: "M43.92 9.12 L34.04 9.55 Q24.15 9.97 14.26 9.55 L4.08 9.12" },
  parts: { body: null, top: null },
  motion: [
    { verb: "press", part: "top", depth: 2.2, sfx: "chop" },
    { verb: "press", part: "body", depth: 1, sfx: "none", delay: 60 },
  ],
};
