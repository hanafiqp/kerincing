// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "noodle-bowl", label: "Noodle bowl", group: "Kitchen things", story: "Slurp", color: "#FF5263", accent: "#C98A3A",
  body: "ceramic", size: 0.6,
  glass: { front: ["bowl"], back: ["sticks"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sticks">
    <path class="sh" d="M28.53 21.95 A1.8 1.8 0 0 1 25.47 20.05 L36.47 2.45 A1.8 1.8 0 0 1 39.53 4.35 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M28.53 21.95 A1.8 1.8 0 0 1 25.47 20.05 L36.47 2.45 A1.8 1.8 0 0 1 39.53 4.35 Z" fill="#C98A3A"/>
    <path class="sh" d="M35.08 22.03 A1.8 1.8 0 0 1 32.12 19.97 L42.52 4.97 A1.8 1.8 0 0 1 45.48 7.03 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M35.08 22.03 A1.8 1.8 0 0 1 32.12 19.97 L42.52 4.97 A1.8 1.8 0 0 1 45.48 7.03 Z" fill="#C98A3A"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M3.6 21 H44.4 C44 32 38 38 32 40 V43.6 H16 V40 C10 38 4 32 3.6 21 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.6 21 H44.4 C44 32 38 38 32 40 V43.6 H16 V40 C10 38 4 32 3.6 21 Z" fill="#FF5263"/>
    <path d="M11 28 L16 30.6 L21 28 L26 30.6 L31 28 L36 30.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sticks">
    <path class="gap" d="M28.53 21.95 A1.8 1.8 0 0 1 25.47 20.05 L36.47 2.45 A1.8 1.8 0 0 1 39.53 4.35 Z"/>
    <path d="M28.53 21.95 A1.8 1.8 0 0 1 25.47 20.05 L36.47 2.45 A1.8 1.8 0 0 1 39.53 4.35 Z"/>
    <path class="gap" d="M35.08 22.03 A1.8 1.8 0 0 1 32.12 19.97 L42.52 4.97 A1.8 1.8 0 0 1 45.48 7.03 Z"/>
    <path d="M35.08 22.03 A1.8 1.8 0 0 1 32.12 19.97 L42.52 4.97 A1.8 1.8 0 0 1 45.48 7.03 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M3.6 21 H44.4 C44 32 38 38 32 40 V43.6 H16 V40 C10 38 4 32 3.6 21 Z"/>
    <path d="M3.6 21 H44.4 C44 32 38 38 32 40 V43.6 H16 V40 C10 38 4 32 3.6 21 Z"/>
    <path class="ko" d="M10.94 28.11 Q10.25 29.44 11.58 30.13 L15.29 32.06 Q16 32.43 16.71 32.06 L20.29 30.2 Q21 29.83 21.71 30.2 L25.29 32.06 Q26 32.43 26.71 32.06 L30.29 30.2 Q31 29.83 31.71 30.2 L33.92 31.35 Q35.25 32.04 35.94 30.71 L36.06 30.49 Q36.75 29.16 35.42 28.47 L31.71 26.54 Q31 26.17 30.29 26.54 L26.71 28.4 Q26 28.77 25.29 28.4 L21.71 26.54 Q21 26.17 20.29 26.54 L16.71 28.4 Q16 28.77 15.29 28.4 L13.08 27.25 Q11.75 26.56 11.06 27.89 Z"/>
    </g>`,
  line: `
    <g data-part="sticks">
    <path class="s ac" d="M28.53 21.95 A1.8 1.8 0 0 1 25.47 20.05 L36.47 2.45 A1.8 1.8 0 0 1 39.53 4.35 Z"/>
    <path class="s ac" d="M35.08 22.03 A1.8 1.8 0 0 1 32.12 19.97 L42.52 4.97 A1.8 1.8 0 0 1 45.48 7.03 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s" d="M3.6 21 H44.4 C44 32 38 38 32 40 V43.6 H16 V40 C10 38 4 32 3.6 21 Z"/>
    <path d="M11 28 L16 30.6 L21 28 L26 30.6 L31 28 L36 30.6"/>
    </g>`,
  pen: { 0: "M26.84 21.25 L38.16 3.15", 1: "M33.43 21.25 L44.17 5.75", 2: [42.8, 7.4] },
  parts: { sticks: null, bowl: null },
  motion: [
    { verb: "slide", part: "sticks", by: [0, -4], hold: 50, sfx: "slurp" },
  ],
};
