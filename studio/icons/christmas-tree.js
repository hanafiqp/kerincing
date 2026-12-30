// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "christmas-tree", label: "Christmas tree", group: "Holidays", story: "Lights twinkle", color: "#2FC274", accent: "#FFBE2E",
  body: "plant", size: 2,
  glass: { front: ["tree"], back: ["star", "trunk"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="star">
    <path class="sh" d="M24 .6 L25.88 4.41 L30.09 5.02 L27.04 7.99 L27.76 12.18 L24 10.2 L20.24 12.18 L20.96 7.99 L17.91 5.02 L22.12 4.41 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 .6 L25.88 4.41 L30.09 5.02 L27.04 7.99 L27.76 12.18 L24 10.2 L20.24 12.18 L20.96 7.99 L17.91 5.02 L22.12 4.41 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="trunk">
    <path class="sh" d="M21.6 37 H26.4 A1.6 1.6 0 0 1 28 38.6 V43.4 A1.6 1.6 0 0 1 26.4 45 H21.6 A1.6 1.6 0 0 1 20 43.4 V38.6 A1.6 1.6 0 0 1 21.6 37 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21.6 37 H26.4 A1.6 1.6 0 0 1 28 38.6 V43.4 A1.6 1.6 0 0 1 26.4 45 H21.6 A1.6 1.6 0 0 1 20 43.4 V38.6 A1.6 1.6 0 0 1 21.6 37 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="tree">
    <path class="sh" d="M24 9 L33 20 H30 L38 29 H34 L42.4 39 H5.6 L14 29 H10 L18 20 H15 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 9 L33 20 H30 L38 29 H34 L42.4 39 H5.6 L14 29 H10 L18 20 H15 Z" fill="#2FC274"/>
    <circle cx="23" cy="19" r="1.9" fill="#fff"/>
    <circle cx="19" cy="27.4" r="1.9" fill="#fff"/>
    <circle cx="29.4" cy="28" r="1.9" fill="#fff"/>
    <circle cx="16" cy="34.6" r="1.9" fill="#fff"/>
    <circle cx="26" cy="35" r="1.9" fill="#fff"/>
    <circle cx="35" cy="35" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="star">
    <path class="gap" d="M24 .6 L25.88 4.41 L30.09 5.02 L27.04 7.99 L27.76 12.18 L24 10.2 L20.24 12.18 L20.96 7.99 L17.91 5.02 L22.12 4.41 Z"/>
    <path d="M24 .6 L25.88 4.41 L30.09 5.02 L27.04 7.99 L27.76 12.18 L24 10.2 L20.24 12.18 L20.96 7.99 L17.91 5.02 L22.12 4.41 Z"/>
    </g>
    <g data-part="trunk">
    <path class="gap" d="M21.6 37 H26.4 A1.6 1.6 0 0 1 28 38.6 V43.4 A1.6 1.6 0 0 1 26.4 45 H21.6 A1.6 1.6 0 0 1 20 43.4 V38.6 A1.6 1.6 0 0 1 21.6 37 Z"/>
    <path d="M21.6 37 H26.4 A1.6 1.6 0 0 1 28 38.6 V43.4 A1.6 1.6 0 0 1 26.4 45 H21.6 A1.6 1.6 0 0 1 20 43.4 V38.6 A1.6 1.6 0 0 1 21.6 37 Z"/>
    </g>
    <g data-part="tree">
    <path class="gap" d="M24 9 L33 20 H30 L38 29 H34 L42.4 39 H5.6 L14 29 H10 L18 20 H15 Z"/>
    <path d="M24 9 L33 20 H30 L38 29 H34 L42.4 39 H5.6 L14 29 H10 L18 20 H15 Z"/>
    <circle class="ko" cx="23" cy="19" r="1.9"/>
    <circle class="ko" cx="19" cy="27.4" r="1.9"/>
    <circle class="ko" cx="29.4" cy="28" r="1.9"/>
    <circle class="ko" cx="16" cy="34.6" r="1.9"/>
    <circle class="ko" cx="26" cy="35" r="1.9"/>
    <circle class="ko" cx="35" cy="35" r="1.9"/>
    </g>`,
  line: `
    <g data-part="star">
    <path class="s ac" d="M24 .6 L25.88 4.41 L30.09 5.02 L27.04 7.99 L27.76 12.18 L24 10.2 L20.24 12.18 L20.96 7.99 L17.91 5.02 L22.12 4.41 Z"/>
    </g>
    <g data-part="trunk">
    <path class="s ac" d="M21.6 37 H26.4 A1.6 1.6 0 0 1 28 38.6 V43.4 A1.6 1.6 0 0 1 26.4 45 H21.6 A1.6 1.6 0 0 1 20 43.4 V38.6 A1.6 1.6 0 0 1 21.6 37 Z"/>
    </g>
    <g data-part="tree">
    <path class="s" d="M24 9 L33 20 H30 L38 29 H34 L42.4 39 H5.6 L14 29 H10 L18 20 H15 Z"/>
    <circle class="dot" cx="23" cy="19" r="1.61"/>
    <circle class="dot" cx="19" cy="27.4" r="1.61"/>
    <circle class="dot" cx="29.4" cy="28" r="1.61"/>
    <circle class="dot" cx="16" cy="34.6" r="1.61"/>
    <circle class="dot" cx="26" cy="35" r="1.61"/>
    <circle class="dot" cx="35" cy="35" r="1.61"/>
    </g>`,
  pen: { 2: [19.4, 7.4] },
  parts: { star: null, trunk: null, tree: null },
  motion: [
    { verb: "pop", part: "star", scale: 1.3, sfx: "jingle" },
    { verb: "ring", part: "tree", pivot: [24, 44], amp: 4, cycles: 2, tone: "none", sfx: "none" },
  ],
};
