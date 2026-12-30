// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crayons", label: "Crayons", group: "School & office", story: "Colors in a row", color: "#FF8A3D", accent: "#4A90FF",
  body: "paper", size: 0.2,
  glass: { front: ["sticks"], back: ["tips"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tips">
    <path class="sh" d="M8 14 L11 5 H13 L16 14 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 14 L11 5 H13 L16 14 Z" fill="#4A90FF"/>
    <path class="sh" d="M20 10 L23 3 H25 L28 10 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M20 10 L23 3 H25 L28 10 Z" fill="#4A90FF"/>
    <path class="sh" d="M32 14 L35 5 H37 L40 14 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M32 14 L35 5 H37 L40 14 Z" fill="#4A90FF"/>
    </g>
    <g data-part="sticks">
    <path class="sh" d="M8 13 H16 A2 2 0 0 1 18 15 V42 A2 2 0 0 1 16 44 H8 A2 2 0 0 1 6 42 V15 A2 2 0 0 1 8 13 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 13 H16 A2 2 0 0 1 18 15 V42 A2 2 0 0 1 16 44 H8 A2 2 0 0 1 6 42 V15 A2 2 0 0 1 8 13 Z" fill="#FF8A3D"/>
    <path class="sh" d="M20 9 H28 A2 2 0 0 1 30 11 V42 A2 2 0 0 1 28 44 H20 A2 2 0 0 1 18 42 V11 A2 2 0 0 1 20 9 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M20 9 H28 A2 2 0 0 1 30 11 V42 A2 2 0 0 1 28 44 H20 A2 2 0 0 1 18 42 V11 A2 2 0 0 1 20 9 Z" fill="#FF8A3D"/>
    <path class="sh" d="M32 13 H40 A2 2 0 0 1 42 15 V42 A2 2 0 0 1 40 44 H32 A2 2 0 0 1 30 42 V15 A2 2 0 0 1 32 13 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M32 13 H40 A2 2 0 0 1 42 15 V42 A2 2 0 0 1 40 44 H32 A2 2 0 0 1 30 42 V15 A2 2 0 0 1 32 13 Z" fill="#FF8A3D"/>
    <path d="M8 22 L16 22 M20 19 L28 19 M32 22 L40 22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tips">
    <path class="gap" d="M8 14 L11 5 H13 L16 14 Z"/>
    <path d="M8 14 L11 5 H13 L16 14 Z"/>
    <path class="gap" d="M20 10 L23 3 H25 L28 10 Z"/>
    <path d="M20 10 L23 3 H25 L28 10 Z"/>
    <path class="gap" d="M32 14 L35 5 H37 L40 14 Z"/>
    <path d="M32 14 L35 5 H37 L40 14 Z"/>
    </g>
    <g data-part="sticks">
    <path class="gap" d="M8 13 H16 A2 2 0 0 1 18 15 V42 A2 2 0 0 1 16 44 H8 A2 2 0 0 1 6 42 V15 A2 2 0 0 1 8 13 Z"/>
    <path d="M8 13 H16 A2 2 0 0 1 18 15 V42 A2 2 0 0 1 16 44 H8 A2 2 0 0 1 6 42 V15 A2 2 0 0 1 8 13 Z"/>
    <path class="gap" d="M20 9 H28 A2 2 0 0 1 30 11 V42 A2 2 0 0 1 28 44 H20 A2 2 0 0 1 18 42 V11 A2 2 0 0 1 20 9 Z"/>
    <path d="M20 9 H28 A2 2 0 0 1 30 11 V42 A2 2 0 0 1 28 44 H20 A2 2 0 0 1 18 42 V11 A2 2 0 0 1 20 9 Z"/>
    <path class="gap" d="M32 13 H40 A2 2 0 0 1 42 15 V42 A2 2 0 0 1 40 44 H32 A2 2 0 0 1 30 42 V15 A2 2 0 0 1 32 13 Z"/>
    <path d="M32 13 H40 A2 2 0 0 1 42 15 V42 A2 2 0 0 1 40 44 H32 A2 2 0 0 1 30 42 V15 A2 2 0 0 1 32 13 Z"/>
    <path class="ko" d="M8 22.12 Q8 23.62 9.5 23.62 L14.5 23.62 Q16 23.62 16 22.12 L16 21.88 Q16 20.38 14.5 20.38 L9.5 20.38 Q8 20.38 8 21.88 Z"/>
    <path class="ko" d="M20 19.12 Q20 20.62 21.5 20.62 L26.5 20.62 Q28 20.62 28 19.12 L28 18.88 Q28 17.38 26.5 17.38 L21.5 17.38 Q20 17.38 20 18.88 Z"/>
    <path class="ko" d="M32 22.12 Q32 23.62 33.5 23.62 L38.5 23.62 Q40 23.62 40 22.12 L40 21.88 Q40 20.38 38.5 20.38 L33.5 20.38 Q32 20.38 32 21.88 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tips">
    <path class="s ac" d="M8 14 L11 5 H13 L16 14 Z"/>
    <path class="s ac" d="M20 10 L23 3 H25 L28 10 Z"/>
    <path class="s ac" d="M32 14 L35 5 H37 L40 14 Z"/>
    </g>
    <g data-part="sticks">
    <path class="s" d="M8 13 H16 A2 2 0 0 1 18 15 V42 A2 2 0 0 1 16 44 H8 A2 2 0 0 1 6 42 V15 A2 2 0 0 1 8 13 Z"/>
    <path class="s" d="M20 9 H28 A2 2 0 0 1 30 11 V42 A2 2 0 0 1 28 44 H20 A2 2 0 0 1 18 42 V11 A2 2 0 0 1 20 9 Z"/>
    <path class="s" d="M32 13 H40 A2 2 0 0 1 42 15 V42 A2 2 0 0 1 40 44 H32 A2 2 0 0 1 30 42 V15 A2 2 0 0 1 32 13 Z"/>
    <path d="M8 22 L16 22 M20 19 L28 19 M32 22 L40 22"/>
    </g>
    </g>`,
  pen: { 3: [59, 6.2], 5: [25.4, 6.2] },
  parts: { all: null, tips: "all", sticks: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "click" },
  ],
};
