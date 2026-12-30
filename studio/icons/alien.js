// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "alien", label: "Alien", group: "Space", story: "Tilts its head: take me to your leader", color: "#6CCB5F",
  body: "creature", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="head">
    <path class="sh" d="M24 3.4 C36.4 3.4 43 11.6 42 21.6 C41 32 31 45 24 45 C17 45 7 32 6 21.6 C5 11.6 11.6 3.4 24 3.4 Z" fill="#549b53" transform="translate(0 1.6)"/>
    <path d="M24 3.4 C36.4 3.4 43 11.6 42 21.6 C41 32 31 45 24 45 C17 45 7 32 6 21.6 C5 11.6 11.6 3.4 24 3.4 Z" fill="#6CCB5F"/>
    <path d="M21 37 L27 37" fill="none" stroke="#1D3B2A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.4 18.4 C16.4 18 21.4 22.4 21.8 28.6 C15.4 29 10.4 25 10.4 18.4 Z" fill="#1D3B2A"/>
    <path d="M37.6 18.4 C31.6 18 26.6 22.4 26.2 28.6 C32.6 29 37.6 25 37.6 18.4 Z" fill="#1D3B2A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="head">
    <path class="gap" d="M24 3.4 C36.4 3.4 43 11.6 42 21.6 C41 32 31 45 24 45 C17 45 7 32 6 21.6 C5 11.6 11.6 3.4 24 3.4 Z"/>
    <path d="M24 3.4 C36.4 3.4 43 11.6 42 21.6 C41 32 31 45 24 45 C17 45 7 32 6 21.6 C5 11.6 11.6 3.4 24 3.4 Z"/>
    <path class="ko" d="M21 37.1 Q21 38.4 22.3 38.4 L25.7 38.4 Q27 38.4 27 37.1 L27 36.9 Q27 35.6 25.7 35.6 L22.3 35.6 Q21 35.6 21 36.9 Z"/>
    <path class="ko" d="M10.4 18.4 C16.4 18 21.4 22.4 21.8 28.6 C15.4 29 10.4 25 10.4 18.4 Z"/>
    <path class="ko" d="M37.6 18.4 C31.6 18 26.6 22.4 26.2 28.6 C32.6 29 37.6 25 37.6 18.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="head">
    <path class="s" d="M24 3.4 C36.4 3.4 43 11.6 42 21.6 C41 32 31 45 24 45 C17 45 7 32 6 21.6 C5 11.6 11.6 3.4 24 3.4 Z"/>
    <path d="M21 37 L27 37"/>
    <path class="dot" d="M10.4 18.4 C16.4 18 21.4 22.4 21.8 28.6 C15.4 29 10.4 25 10.4 18.4 Z"/>
    <path class="dot" d="M37.6 18.4 C31.6 18 26.6 22.4 26.2 28.6 C32.6 29 37.6 25 37.6 18.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [12.2, 7.4] },
  parts: { all: null, head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], amp: 10, cycles: 1, tone: "none", sfx: "bubble" },
  ],
};
