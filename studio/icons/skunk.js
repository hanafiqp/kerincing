// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "skunk", label: "Skunk", group: "Wild animals", story: "You will know it was here", color: "#6674C8", accent: "#A3B1CC",
  body: "creature", size: 1,
  glass: { front: ["tail", "body"], back: [], top: ["stripe"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M17 41 C5 39 2 28 5 18 C7 9 15 3 22 5 C28 7 27 14 22 15 C17 17 16 22 18 27 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M17 41 C5 39 2 28 5 18 C7 9 15 3 22 5 C28 7 27 14 22 15 C17 17 16 22 18 27 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M16 42 C14 32 20 25 29 25 C31 21 36 20 39 22 C44 25 45 30 45 32 C45 35 42 36 39 36 C38 39 38 42 38 45 H32 V41 H24 V45 H18 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M16 42 C14 32 20 25 29 25 C31 21 36 20 39 22 C44 25 45 30 45 32 C45 35 42 36 39 36 C38 39 38 42 38 45 H32 V41 H24 V45 H18 Z" fill="#6674C8"/>
    <circle cx="38.6" cy="28" r="1.8" fill="#fff"/>
    </g>
    <g data-part="stripe">
    <path d="M22 32 L30 29" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M17 41 C5 39 2 28 5 18 C7 9 15 3 22 5 C28 7 27 14 22 15 C17 17 16 22 18 27 Z"/>
    <path d="M17 41 C5 39 2 28 5 18 C7 9 15 3 22 5 C28 7 27 14 22 15 C17 17 16 22 18 27 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M16 42 C14 32 20 25 29 25 C31 21 36 20 39 22 C44 25 45 30 45 32 C45 35 42 36 39 36 C38 39 38 42 38 45 H32 V41 H24 V45 H18 Z"/>
    <path d="M16 42 C14 32 20 25 29 25 C31 21 36 20 39 22 C44 25 45 30 45 32 C45 35 42 36 39 36 C38 39 38 42 38 45 H32 V41 H24 V45 H18 Z"/>
    <circle class="ko" cx="38.6" cy="28" r="1.8"/>
    </g>
    <g data-part="stripe">
    <path class="ko" d="M22.05 32.13 Q22.68 33.82 24.37 33.19 L29 31.45 Q30.68 30.82 30.05 29.13 L29.95 28.87 Q29.32 27.18 27.63 27.81 L23 29.55 Q21.32 30.18 21.95 31.87 Z"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M17 41 C5 39 2 28 5 18 C7 9 15 3 22 5 C28 7 27 14 22 15 C17 17 16 22 18 27 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M16 42 C14 32 20 25 29 25 C31 21 36 20 39 22 C44 25 45 30 45 32 C45 35 42 36 39 36 C38 39 38 42 38 45 H32 V41 H24 V45 H18 Z"/>
    <circle class="dot" cx="38.6" cy="28" r="1.53"/>
    </g>
    <g data-part="stripe">
    <path d="M22 32 L30 29"/>
    </g>`,
  pen: { 0: [69.8, 6.8], 1: [32, 6.9] },
  parts: { tail: null, body: null, stripe: null },
  motion: [
    { verb: "ring", part: "tail", pivot: [18, 41], amp: 10, cycles: 2, tone: "none", sfx: "steam" },
  ],
};
