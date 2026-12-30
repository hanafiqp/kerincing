// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "golf-hole", label: "Golf hole", group: "Sports", story: "Rolls in", color: "#2FC274", accent: "#FF5263",
  body: "plant", size: 1,
  glass: { front: ["green"], back: ["flag"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flag">
    <path class="sh" d="M24 4 A2 2 0 0 1 28 4 L28 36 A2 2 0 0 1 24 36 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 4 A2 2 0 0 1 28 4 L28 36 A2 2 0 0 1 24 36 Z" fill="#FF5263"/>
    <path class="sh" d="M26 4 L42 10.4 L26 17.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M26 4 L42 10.4 L26 17.4 Z" fill="#FF5263"/>
    </g>
    <g data-part="green">
    <path class="sh" d="M4 37 C10 30.6 38 30.6 44 37 C44 41 36 44 24 44 C12 44 4 41 4 37 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M4 37 C10 30.6 38 30.6 44 37 C44 41 36 44 24 44 C12 44 4 41 4 37 Z" fill="#2FC274"/>
    <circle cx="13.4" cy="37.6" r="2.6" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flag">
    <path class="gap" d="M24 4 A2 2 0 0 1 28 4 L28 36 A2 2 0 0 1 24 36 Z"/>
    <path d="M24 4 A2 2 0 0 1 28 4 L28 36 A2 2 0 0 1 24 36 Z"/>
    <path class="gap" d="M26 4 L42 10.4 L26 17.4 Z"/>
    <path d="M26 4 L42 10.4 L26 17.4 Z"/>
    </g>
    <g data-part="green">
    <path class="gap" d="M4 37 C10 30.6 38 30.6 44 37 C44 41 36 44 24 44 C12 44 4 41 4 37 Z"/>
    <path d="M4 37 C10 30.6 38 30.6 44 37 C44 41 36 44 24 44 C12 44 4 41 4 37 Z"/>
    <circle class="ko" cx="13.4" cy="37.6" r="2.6"/>
    </g>`,
  line: `
    <g data-part="flag">
    <path class="s ac" d="M24 4 A2 2 0 0 1 28 4 L28 36 A2 2 0 0 1 24 36 Z"/>
    <path class="s ac" d="M26 4 L42 10.4 L26 17.4 Z"/>
    </g>
    <g data-part="green">
    <path class="s" d="M4 37 C10 30.6 38 30.6 44 37 C44 41 36 44 24 44 C12 44 4 41 4 37 Z"/>
    <circle class="dot" cx="13.4" cy="37.6" r="2.21"/>
    </g>`,
  pen: { 0: "M26 3.5 L26 36.5", 1: [9.2, 6.2], 2: [32, 6.4] },
  parts: { flag: null, green: null },
  motion: [
    { verb: "ring", part: "flag", pivot: [26, 36], amp: 7, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
