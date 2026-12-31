// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "guava", label: "Guava", group: "Fruit basket", story: "Seeds all through", color: "#2FC274", accent: "#FF5C93",
  body: "plant", size: 0.2,
  glass: { front: ["fruit"], back: ["slice"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="slice">
    <path class="sh" d="M20 32 A12 12 0 1 0 44 32 A12 12 0 1 0 20 32 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M20 32 A12 12 0 1 0 44 32 A12 12 0 1 0 20 32 Z" fill="#FF5C93"/>
    <circle cx="29" cy="30" r="1.4" fill="#fff"/>
    <circle cx="34" cy="29" r="1.4" fill="#fff"/>
    <circle cx="35" cy="34" r="1.4" fill="#fff"/>
    <circle cx="30" cy="35" r="1.4" fill="#fff"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M18 6 C26 6 32 13 32 23 C32 33 26 39 18 39 C10 39 4 33 4 23 C4 13 10 6 18 6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M18 6 C26 6 32 13 32 23 C32 33 26 39 18 39 C10 39 4 33 4 23 C4 13 10 6 18 6 Z" fill="#2FC274"/>
    <path d="M9.4 22.6 L9.59 20.81 L10.14 19.1 L11.04 17.55 L12.25 16.21 L13.7 15.15" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="slice">
    <path class="gap" d="M20 32 A12 12 0 1 0 44 32 A12 12 0 1 0 20 32 Z"/>
    <path d="M20 32 A12 12 0 1 0 44 32 A12 12 0 1 0 20 32 Z"/>
    <circle class="ko" cx="29" cy="30" r="1.4"/>
    <circle class="ko" cx="34" cy="29" r="1.4"/>
    <circle class="ko" cx="35" cy="34" r="1.4"/>
    <circle class="ko" cx="30" cy="35" r="1.4"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M18 6 C26 6 32 13 32 23 C32 33 26 39 18 39 C10 39 4 33 4 23 C4 13 10 6 18 6 Z"/>
    <path d="M18 6 C26 6 32 13 32 23 C32 33 26 39 18 39 C10 39 4 33 4 23 C4 13 10 6 18 6 Z"/>
    <path class="ko" d="M10.2 22.68 Q11.01 22.77 11.1 21.96 L11.11 21.88 Q11.18 21.15 11.41 20.46 L11.41 20.46 Q11.63 19.76 12 19.13 L12 19.13 Q12.36 18.5 12.85 17.96 L12.85 17.96 Q13.34 17.42 13.92 16.99 L13.99 16.94 Q14.65 16.46 14.17 15.8 L13.33 14.64 Q12.75 13.84 11.95 14.42 L11.8 14.53 Q11.16 15 10.62 15.59 L10.26 15.99 Q9.72 16.59 9.32 17.28 L9.06 17.75 Q8.66 18.44 8.41 19.2 L8.24 19.71 Q7.99 20.47 7.91 21.27 L7.89 21.45 Q7.79 22.43 8.77 22.53 Z"/>
    </g>`,
  line: `
    <g data-part="slice">
    <path class="s ac" d="M20 32 A12 12 0 1 0 44 32 A12 12 0 1 0 20 32 Z"/>
    <circle class="dot" cx="29" cy="30" r="1.3"/>
    <circle class="dot" cx="34" cy="29" r="1.3"/>
    <circle class="dot" cx="35" cy="34" r="1.3"/>
    <circle class="dot" cx="30" cy="35" r="1.3"/>
    </g>
    <g data-part="fruit">
    <path class="s" d="M18 6 C26 6 32 13 32 23 C32 33 26 39 18 39 C10 39 4 33 4 23 C4 13 10 6 18 6 Z"/>
    <path d="M9.4 22.6 L9.59 20.81 L10.14 19.1 L11.04 17.55 L12.25 16.21 L13.7 15.15"/>
    </g>`,
  pen: { 0: [41.6, 6.2], 5: [8, 6.8] },
  parts: { slice: null, fruit: null },
  motion: [
    { verb: "slide", part: "slice", by: [2.6, 1], hold: 50, sfx: "crunch" },
  ],
};
