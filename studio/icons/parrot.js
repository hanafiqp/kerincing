// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "parrot", label: "Parrot", group: "Wild animals", story: "Repeats what you said", color: "#FF5263", accent: "#4A90FF",
  body: "creature", size: 0.5,
  glass: { front: ["body"], top: ["wing"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M21 3.6 C31 3.6 36.6 10 36.6 19 C36.6 30 34 38 26 45 C23 44.4 21 43.4 20 42 C13 36 10.4 29 10.4 20 V18 L5.4 17 C5 11 8 8.6 12 8 C14 5 17 3.6 21 3.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M21 3.6 C31 3.6 36.6 10 36.6 19 C36.6 30 34 38 26 45 C23 44.4 21 43.4 20 42 C13 36 10.4 29 10.4 20 V18 L5.4 17 C5 11 8 8.6 12 8 C14 5 17 3.6 21 3.6 Z" fill="#FF5263"/>
    </g>
    <g data-part="wing">
    <path class="sh" d="M17 20 C26 19 31 26 30 36 C29 40 27 42 24 43 C16 38 13 29 17 20 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M17 20 C26 19 31 26 30 36 C29 40 27 42 24 43 C16 38 13 29 17 20 Z" fill="#4A90FF"/>
    </g>
    <g data-part="eye">
    <circle cx="18.4" cy="12.6" r="2.2" fill="#c14256"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M21 3.6 C31 3.6 36.6 10 36.6 19 C36.6 30 34 38 26 45 C23 44.4 21 43.4 20 42 C13 36 10.4 29 10.4 20 V18 L5.4 17 C5 11 8 8.6 12 8 C14 5 17 3.6 21 3.6 Z"/>
    <path d="M21 3.6 C31 3.6 36.6 10 36.6 19 C36.6 30 34 38 26 45 C23 44.4 21 43.4 20 42 C13 36 10.4 29 10.4 20 V18 L5.4 17 C5 11 8 8.6 12 8 C14 5 17 3.6 21 3.6 Z"/>
    </g>
    <g data-part="wing">
    <path class="gap" d="M17 20 C26 19 31 26 30 36 C29 40 27 42 24 43 C16 38 13 29 17 20 Z"/>
    <path d="M17 20 C26 19 31 26 30 36 C29 40 27 42 24 43 C16 38 13 29 17 20 Z"/>
    </g>
    <g data-part="eye">
    <circle class="ko" cx="18.4" cy="12.6" r="2.2"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M21 3.6 C31 3.6 36.6 10 36.6 19 C36.6 30 34 38 26 45 C23 44.4 21 43.4 20 42 C13 36 10.4 29 10.4 20 V18 L5.4 17 C5 11 8 8.6 12 8 C14 5 17 3.6 21 3.6 Z"/>
    </g>
    <g data-part="wing">
    <path class="s ac" d="M17 20 C26 19 31 26 30 36 C29 40 27 42 24 43 C16 38 13 29 17 20 Z"/>
    </g>
    <g data-part="eye">
    <circle class="dot" cx="18.4" cy="12.6" r="1.87"/>
    </g>`,
  pen: { 0: [14, 7.4] },
  parts: { body: null, wing: null, eye: null },
  motion: [
    { verb: "slide", part: "body", by: [0, -2], hold: 50, sfx: "squeak" },
    { verb: "slide", part: "eye", by: [0, -2], hold: 50, sfx: "none" },
    { verb: "ring", part: "wing", pivot: [18, 20], amp: 8, cycles: 2, tone: "none", sfx: "none" },
  ],
};
