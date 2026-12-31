// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bubbles", label: "Bubbles", group: "Everyday things", story: "Float and pop", color: "#16B8C4", accent: "#FF5C93",
  body: "water", size: 0.4,
  glass: { front: ["big"], back: ["small"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="big">
    <path class="sh" d="M4 29 A14 14 0 1 0 32 29 A14 14 0 1 0 4 29 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M4 29 A14 14 0 1 0 32 29 A14 14 0 1 0 4 29 Z" fill="#16B8C4"/>
    <path d="M10.03 28.3 L10.25 27.01 L10.68 25.78 L11.3 24.63 L12.1 23.6 L13.06 22.71 L14.15 21.99 L15.35 21.45 L16.61 21.12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="small">
    <path class="sh" d="M29 14 A8 8 0 1 0 45 14 A8 8 0 1 0 29 14 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M29 14 A8 8 0 1 0 45 14 A8 8 0 1 0 29 14 Z" fill="#FF5C93"/>
    <path class="sh" d="M13.6 7.4 A4.4 4.4 0 1 0 22.4 7.4 A4.4 4.4 0 1 0 13.6 7.4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M13.6 7.4 A4.4 4.4 0 1 0 22.4 7.4 A4.4 4.4 0 1 0 13.6 7.4 Z" fill="#FF5C93"/>
    <path class="sh" d="M35 37 A5 5 0 1 0 45 37 A5 5 0 1 0 35 37 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M35 37 A5 5 0 1 0 45 37 A5 5 0 1 0 35 37 Z" fill="#FF5C93"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="big">
    <path class="gap" d="M4 29 A14 14 0 1 0 32 29 A14 14 0 1 0 4 29 Z"/>
    <path d="M4 29 A14 14 0 1 0 32 29 A14 14 0 1 0 4 29 Z"/>
    <path class="ko" d="M11.05 28.48 Q11.63 28.58 11.73 28 L11.74 27.93 Q11.83 27.42 12 26.93 L12 26.93 Q12.17 26.43 12.41 25.97 L12.41 25.97 Q12.66 25.52 12.98 25.1 L12.98 25.1 Q13.3 24.69 13.68 24.34 L13.68 24.34 Q14.06 23.99 14.5 23.7 L14.5 23.7 Q14.93 23.41 15.41 23.2 L15.41 23.2 Q15.89 22.99 16.39 22.85 L16.45 22.84 Q17.02 22.69 16.87 22.12 L16.38 20.25 Q16.2 19.55 15.5 19.74 L15.5 19.74 Q14.81 19.92 14.15 20.21 L14.09 20.24 Q13.37 20.56 12.71 20.99 L12.71 20.99 Q12.06 21.43 11.48 21.96 L11.48 21.96 Q10.9 22.5 10.42 23.12 L10.42 23.12 Q9.94 23.74 9.56 24.43 L9.56 24.43 Q9.19 25.12 8.93 25.87 L8.91 25.93 Q8.68 26.61 8.55 27.32 L8.55 27.32 Q8.43 28.03 9.14 28.15 Z"/>
    </g>
    <g data-part="small">
    <path class="gap" d="M29 14 A8 8 0 1 0 45 14 A8 8 0 1 0 29 14 Z"/>
    <path d="M29 14 A8 8 0 1 0 45 14 A8 8 0 1 0 29 14 Z"/>
    <path class="gap" d="M13.6 7.4 A4.4 4.4 0 1 0 22.4 7.4 A4.4 4.4 0 1 0 13.6 7.4 Z"/>
    <path d="M13.6 7.4 A4.4 4.4 0 1 0 22.4 7.4 A4.4 4.4 0 1 0 13.6 7.4 Z"/>
    <path class="gap" d="M35 37 A5 5 0 1 0 45 37 A5 5 0 1 0 35 37 Z"/>
    <path d="M35 37 A5 5 0 1 0 45 37 A5 5 0 1 0 35 37 Z"/>
    </g>`,
  line: `
    <g data-part="big">
    <path class="s" d="M4 29 A14 14 0 1 0 32 29 A14 14 0 1 0 4 29 Z"/>
    <path d="M10.03 28.3 L10.25 27.01 L10.68 25.78 L11.3 24.63 L12.1 23.6 L13.06 22.71 L14.15 21.99 L15.35 21.45 L16.61 21.12"/>
    </g>
    <g data-part="small">
    <path class="s ac" d="M29 14 A8 8 0 1 0 45 14 A8 8 0 1 0 29 14 Z"/>
    <path class="s ac" d="M13.6 7.4 A4.4 4.4 0 1 0 22.4 7.4 A4.4 4.4 0 1 0 13.6 7.4 Z"/>
    <path class="s ac" d="M35 37 A5 5 0 1 0 45 37 A5 5 0 1 0 35 37 Z"/>
    </g>`,
  pen: { 0: [40.4, 6.4] },
  parts: { big: null, small: null },
  motion: [
    { verb: "slide", part: "small", by: [0, -4], hold: 50, sfx: "bubble" },
    { verb: "pop", part: "big", scale: 1.06, sfx: "none" },
  ],
};
