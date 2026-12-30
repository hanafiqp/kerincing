// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "top-hat", label: "Top hat", group: "Clothing", story: "A tip of the hat", color: "#6C7BA8", accent: "#FF5263",
  body: "cloth", size: 0.3,
  glass: { front: ["hat", "brim"], back: ["ribbon"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ribbon">
    <path class="sh" d="M11.4 24 H36.6 L37 32 H11 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M11.4 24 H36.6 L37 32 H11 Z" fill="#FF5263"/>
    </g>
    <g data-part="hat">
    <path class="sh" d="M10 6 A3 3 0 0 1 13 3.6 H35 A3 3 0 0 1 38 6 L36.6 22.6 H11.4 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M10 6 A3 3 0 0 1 13 3.6 H35 A3 3 0 0 1 38 6 L36.6 22.6 H11.4 Z" fill="#6C7BA8"/>
    </g>
    <g data-part="brim">
    <path class="sh" d="M3 33 H45 C45 39 38 42 24 42 C10 42 3 39 3 33 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M3 33 H45 C45 39 38 42 24 42 C10 42 3 39 3 33 Z" fill="#6C7BA8"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ribbon">
    <path class="gap" d="M11.4 24 H36.6 L37 32 H11 Z"/>
    <path d="M11.4 24 H36.6 L37 32 H11 Z"/>
    </g>
    <g data-part="hat">
    <path class="gap" d="M10 6 A3 3 0 0 1 13 3.6 H35 A3 3 0 0 1 38 6 L36.6 22.6 H11.4 Z"/>
    <path d="M10 6 A3 3 0 0 1 13 3.6 H35 A3 3 0 0 1 38 6 L36.6 22.6 H11.4 Z"/>
    </g>
    <g data-part="brim">
    <path class="gap" d="M3 33 H45 C45 39 38 42 24 42 C10 42 3 39 3 33 Z"/>
    <path d="M3 33 H45 C45 39 38 42 24 42 C10 42 3 39 3 33 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ribbon">
    <path class="s ac" d="M11.4 24 H36.6 L37 32 H11 Z"/>
    </g>
    <g data-part="hat">
    <path class="s" d="M10 6 A3 3 0 0 1 13 3.6 H35 A3 3 0 0 1 38 6 L36.6 22.6 H11.4 Z"/>
    </g>
    <g data-part="brim">
    <path class="s" d="M3 33 H45 C45 39 38 42 24 42 C10 42 3 39 3 33 Z"/>
    </g>
    </g>`,
  pen: { 1: [32, 6.4], 2: "M44.02 35.82 L35.31 36.85 Q31.56 37.29 27.78 37.4 Q24 37.5 20.22 37.39 L20.06 37.39 Q16.12 37.27 12.21 36.8 L3.97 35.8" },
  parts: { all: null, ribbon: "all", hat: "all", brim: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [6, 38], amp: 14, cycles: 1, tone: "none", sfx: "strum" },
  ],
};
