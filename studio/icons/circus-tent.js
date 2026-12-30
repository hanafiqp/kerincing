// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "circus-tent", label: "Circus tent", group: "Parks & fairs", story: "The show begins", color: "#FF5263", accent: "#4A90FF",
  body: "cloth", size: 4,
  glass: { front: ["top"], back: ["flag", "walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flag">
    <path class="sh" d="M23 3 H33 L30 6.6 L33 10 H25.6 V13 H23 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M23 3 H33 L30 6.6 L33 10 H25.6 V13 H23 Z" fill="#4A90FF"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M24 9.4 C30 15 37 18.4 44.4 20 A5 5 0 0 1 36 24 A5.6 5.6 0 0 1 28 24 A5.6 5.6 0 0 1 20 24 A5.6 5.6 0 0 1 12 24 A5 5 0 0 1 3.6 20 C11 18.4 18 15 24 9.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 9.4 C30 15 37 18.4 44.4 20 A5 5 0 0 1 36 24 A5.6 5.6 0 0 1 28 24 A5.6 5.6 0 0 1 20 24 A5.6 5.6 0 0 1 12 24 A5 5 0 0 1 3.6 20 C11 18.4 18 15 24 9.4 Z" fill="#FF5263"/>
    </g>
    <g data-part="walls">
    <path class="sh" d="M7 26.6 H41 V44 H7 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7 26.6 H41 V44 H7 Z" fill="#FFBE2E"/>
    <path d="M24 26.6 L31 44 H17 Z" fill="#fff1d1"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flag">
    <path class="gap" d="M23 3 H33 L30 6.6 L33 10 H25.6 V13 H23 Z"/>
    <path d="M23 3 H33 L30 6.6 L33 10 H25.6 V13 H23 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M24 9.4 C30 15 37 18.4 44.4 20 A5 5 0 0 1 36 24 A5.6 5.6 0 0 1 28 24 A5.6 5.6 0 0 1 20 24 A5.6 5.6 0 0 1 12 24 A5 5 0 0 1 3.6 20 C11 18.4 18 15 24 9.4 Z"/>
    <path d="M24 9.4 C30 15 37 18.4 44.4 20 A5 5 0 0 1 36 24 A5.6 5.6 0 0 1 28 24 A5.6 5.6 0 0 1 20 24 A5.6 5.6 0 0 1 12 24 A5 5 0 0 1 3.6 20 C11 18.4 18 15 24 9.4 Z"/>
    </g>
    <g data-part="walls">
    <path class="gap" d="M7 26.6 H41 V44 H7 Z"/>
    <path d="M7 26.6 H41 V44 H7 Z"/>
    <path class="ko" d="M24 26.6 L31 44 H17 Z"/>
    </g>`,
  line: `
    <g data-part="flag">
    <path class="s ac" d="M23 3 H33 L30 6.6 L33 10 H25.6 V13 H23 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M24 9.4 C30 15 37 18.4 44.4 20 A5 5 0 0 1 36 24 A5.6 5.6 0 0 1 28 24 A5.6 5.6 0 0 1 20 24 A5.6 5.6 0 0 1 12 24 A5 5 0 0 1 3.6 20 C11 18.4 18 15 24 9.4 Z"/>
    </g>
    <g data-part="walls">
    <path class="s ac" d="M7 26.6 H41 V44 H7 Z"/>
    <path class="s lt" d="M24 26.6 L31 44 H17 Z"/>
    </g>`,
  pen: { 1: [8, 6.9], 2: [39.8, 7.1] },
  parts: { flag: null, top: null, walls: null },
  motion: [
    { verb: "ring", part: "flag", pivot: [24, 12], amp: 9, cycles: 2, tone: "none", sfx: "brass" },
    { verb: "press", part: "top", depth: 1.6, sfx: "none" },
  ],
};
