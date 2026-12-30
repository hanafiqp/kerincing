// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "unit-test", label: "Unit test", group: "Developer", story: "Green check", color: "#2FC274", accent: "#5B6BD6",
  body: "glass", size: 0.2,
  glass: { front: ["flask"], back: ["lip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flask">
    <path class="sh" d="M17 11 H31 V21 L42 39 A3.6 3.6 0 0 1 39 44.4 H9 A3.6 3.6 0 0 1 6 39 L17 21 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M17 11 H31 V21 L42 39 A3.6 3.6 0 0 1 39 44.4 H9 A3.6 3.6 0 0 1 6 39 L17 21 Z" fill="#2FC274"/>
    <path d="M17 33 L22.4 38 L32 28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="lip">
    <path class="sh" d="M16 3.6 H32 A2.4 2.4 0 0 1 34.4 6 V8.2 A2.4 2.4 0 0 1 32 10.6 H16 A2.4 2.4 0 0 1 13.6 8.2 V6 A2.4 2.4 0 0 1 16 3.6 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M16 3.6 H32 A2.4 2.4 0 0 1 34.4 6 V8.2 A2.4 2.4 0 0 1 32 10.6 H16 A2.4 2.4 0 0 1 13.6 8.2 V6 A2.4 2.4 0 0 1 16 3.6 Z" fill="#5B6BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flask">
    <path class="gap" d="M17 11 H31 V21 L42 39 A3.6 3.6 0 0 1 39 44.4 H9 A3.6 3.6 0 0 1 6 39 L17 21 Z"/>
    <path d="M17 11 H31 V21 L42 39 A3.6 3.6 0 0 1 39 44.4 H9 A3.6 3.6 0 0 1 6 39 L17 21 Z"/>
    <path class="ko" d="M16.89 33.12 Q15.53 34.58 17 35.94 L21.9 40.48 Q22.49 41.03 23.04 40.45 L32.17 30.94 Q33.56 29.5 32.12 28.11 L31.88 27.89 Q30.44 26.5 29.06 27.95 L22.86 34.4 Q22.31 34.97 21.72 34.43 L19.94 32.77 Q18.47 31.42 17.11 32.88 Z"/>
    </g>
    <g data-part="lip">
    <path class="gap" d="M16 3.6 H32 A2.4 2.4 0 0 1 34.4 6 V8.2 A2.4 2.4 0 0 1 32 10.6 H16 A2.4 2.4 0 0 1 13.6 8.2 V6 A2.4 2.4 0 0 1 16 3.6 Z"/>
    <path d="M16 3.6 H32 A2.4 2.4 0 0 1 34.4 6 V8.2 A2.4 2.4 0 0 1 32 10.6 H16 A2.4 2.4 0 0 1 13.6 8.2 V6 A2.4 2.4 0 0 1 16 3.6 Z"/>
    </g>`,
  line: `
    <g data-part="flask">
    <path class="s" d="M17 11 H31 V21 L42 39 A3.6 3.6 0 0 1 39 44.4 H9 A3.6 3.6 0 0 1 6 39 L17 21 Z"/>
    <path d="M17 33 L22.4 38 L32 28"/>
    </g>
    <g data-part="lip">
    <path class="s ac" d="M16 3.6 H32 A2.4 2.4 0 0 1 34.4 6 V8.2 A2.4 2.4 0 0 1 32 10.6 H16 A2.4 2.4 0 0 1 13.6 8.2 V6 A2.4 2.4 0 0 1 16 3.6 Z"/>
    </g>`,
  pen: { 0: [17.6, 7.4], 2: "M14.9 7.1 L33.1 7.1" },
  parts: { flask: null, lip: null },
  motion: [
    { verb: "pop", part: "flask", scale: 1.08, sfx: "success" },
  ],
};
