// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pendulum", label: "Pendulum", group: "Science", story: "Swings on its string", color: "#5D6BD8", accent: "#C98A3A",
  body: "metal", size: 0.9,
  glass: { front: ["bob"], back: ["frame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M7.6 3.4 H40.4 A2.6 2.6 0 0 1 43 6 V7.8 A2.6 2.6 0 0 1 40.4 10.4 H7.6 A2.6 2.6 0 0 1 5 7.8 V6 A2.6 2.6 0 0 1 7.6 3.4 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M7.6 3.4 H40.4 A2.6 2.6 0 0 1 43 6 V7.8 A2.6 2.6 0 0 1 40.4 10.4 H7.6 A2.6 2.6 0 0 1 5 7.8 V6 A2.6 2.6 0 0 1 7.6 3.4 Z" fill="#C98A3A"/>
    </g>
    <g data-part="bob">
    <path class="sh" d="M21.7 9 A2.3 2.3 0 0 1 26.3 9 L26.3 32 A2.3 2.3 0 0 1 21.7 32 Z" fill="#4954ac" transform="translate(0 1.6)"/>
    <path d="M21.7 9 A2.3 2.3 0 0 1 26.3 9 L26.3 32 A2.3 2.3 0 0 1 21.7 32 Z" fill="#5D6BD8"/>
    <path class="sh" d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z" fill="#4954ac" transform="translate(0 1.6)"/>
    <path d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z" fill="#5D6BD8"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M7.6 3.4 H40.4 A2.6 2.6 0 0 1 43 6 V7.8 A2.6 2.6 0 0 1 40.4 10.4 H7.6 A2.6 2.6 0 0 1 5 7.8 V6 A2.6 2.6 0 0 1 7.6 3.4 Z"/>
    <path d="M7.6 3.4 H40.4 A2.6 2.6 0 0 1 43 6 V7.8 A2.6 2.6 0 0 1 40.4 10.4 H7.6 A2.6 2.6 0 0 1 5 7.8 V6 A2.6 2.6 0 0 1 7.6 3.4 Z"/>
    </g>
    <g data-part="bob">
    <path class="gap" d="M21.7 9 A2.3 2.3 0 0 1 26.3 9 L26.3 32 A2.3 2.3 0 0 1 21.7 32 Z"/>
    <path d="M21.7 9 A2.3 2.3 0 0 1 26.3 9 L26.3 32 A2.3 2.3 0 0 1 21.7 32 Z"/>
    <path class="gap" d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z"/>
    <path d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s ac" d="M7.6 3.4 H40.4 A2.6 2.6 0 0 1 43 6 V7.8 A2.6 2.6 0 0 1 40.4 10.4 H7.6 A2.6 2.6 0 0 1 5 7.8 V6 A2.6 2.6 0 0 1 7.6 3.4 Z"/>
    </g>
    <g data-part="bob">
    <path class="s" d="M21.7 9 A2.3 2.3 0 0 1 26.3 9 L26.3 32 A2.3 2.3 0 0 1 21.7 32 Z"/>
    <path class="s" d="M14.4 35 A9.6 9.6 0 1 0 33.6 35 A9.6 9.6 0 1 0 14.4 35 Z"/>
    </g>`,
  pen: { 0: "M6.3 6.9 L41.7 6.9", 1: "M24 8.2 L24 32.8", 2: [31.4, 6.2] },
  parts: { frame: null, bob: null },
  motion: [
    { verb: "ring", part: "bob", pivot: [24, 7], amp: 22, cycles: 3, tone: "none", sfx: "clink" },
  ],
};
