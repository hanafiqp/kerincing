// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "smart-plug", label: "Smart plug", group: "Gadgets", story: "Off from anywhere", color: "#2FC274", accent: "#A3B1CC",
  body: "plastic", size: 0.2,
  glass: { front: ["plug"], back: ["prongs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="prongs">
    <path class="sh" d="M14.5 5 A2.5 2.5 0 0 1 19.5 5 L19.5 14 A2.5 2.5 0 0 1 14.5 14 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M14.5 5 A2.5 2.5 0 0 1 19.5 5 L19.5 14 A2.5 2.5 0 0 1 14.5 14 Z" fill="#A3B1CC"/>
    <path class="sh" d="M28.5 5 A2.5 2.5 0 0 1 33.5 5 L33.5 14 A2.5 2.5 0 0 1 28.5 14 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M28.5 5 A2.5 2.5 0 0 1 33.5 5 L33.5 14 A2.5 2.5 0 0 1 28.5 14 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="plug">
    <path class="sh" d="M8 13 H40 V25 C40 33 34 38 27.4 39 V44.4 H20.6 V39 C14 38 8 33 8 25 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 13 H40 V25 C40 33 34 38 27.4 39 V44.4 H20.6 V39 C14 38 8 33 8 25 Z" fill="#2FC274"/>
    <path d="M26 16.6 L17.6 27 H23 L21.4 35 L30.4 24 H25 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="prongs">
    <path class="gap" d="M14.5 5 A2.5 2.5 0 0 1 19.5 5 L19.5 14 A2.5 2.5 0 0 1 14.5 14 Z"/>
    <path d="M14.5 5 A2.5 2.5 0 0 1 19.5 5 L19.5 14 A2.5 2.5 0 0 1 14.5 14 Z"/>
    <path class="gap" d="M28.5 5 A2.5 2.5 0 0 1 33.5 5 L33.5 14 A2.5 2.5 0 0 1 28.5 14 Z"/>
    <path d="M28.5 5 A2.5 2.5 0 0 1 33.5 5 L33.5 14 A2.5 2.5 0 0 1 28.5 14 Z"/>
    </g>
    <g data-part="plug">
    <path class="gap" d="M8 13 H40 V25 C40 33 34 38 27.4 39 V44.4 H20.6 V39 C14 38 8 33 8 25 Z"/>
    <path d="M8 13 H40 V25 C40 33 34 38 27.4 39 V44.4 H20.6 V39 C14 38 8 33 8 25 Z"/>
    <path class="ko" d="M26 16.6 L17.6 27 H23 L21.4 35 L30.4 24 H25 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="prongs">
    <path class="s ac" d="M14.5 5 A2.5 2.5 0 0 1 19.5 5 L19.5 14 A2.5 2.5 0 0 1 14.5 14 Z"/>
    <path class="s ac" d="M28.5 5 A2.5 2.5 0 0 1 33.5 5 L33.5 14 A2.5 2.5 0 0 1 28.5 14 Z"/>
    </g>
    <g data-part="plug">
    <path class="s" d="M8 13 H40 V25 C40 33 34 38 27.4 39 V44.4 H20.6 V39 C14 38 8 33 8 25 Z"/>
    <path class="s lt" d="M26 16.6 L17.6 27 H23 L21.4 35 L30.4 24 H25 Z"/>
    </g>
    </g>`,
  pen: { 0: "M17 4 L17 15", 1: "M31 4 L31 15", 2: [33.8, 7.4] },
  parts: { all: null, prongs: "all", plug: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "snip" },
  ],
};
