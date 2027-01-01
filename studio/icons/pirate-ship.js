// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pirate-ship", label: "Pirate ship", group: "Boats", story: "Arr, hand over the snacks", color: "#A9683A", accent: "#6674C8",
  body: "wood", size: 5,
  glass: { front: ["sail", "hull"], back: ["mast"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sail">
    <path class="sh" d="M9 7 C18 4 30 4 39 7 C36 14 36 20 39 26 C30 23 18 23 9 26 C12 20 12 14 9 7 Z" fill="#505ba0" transform="translate(0 1.6)"/>
    <path d="M9 7 C18 4 30 4 39 7 C36 14 36 20 39 26 C30 23 18 23 9 26 C12 20 12 14 9 7 Z" fill="#6674C8"/>
    <path d="M20.6 19.4 L27.4 19.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="20" cy="13" r="2.5" fill="#fff"/>
    <circle cx="28" cy="13" r="2.5" fill="#fff"/>
    </g>
    <g data-part="mast">
    <path class="sh" d="M22.1 3 A1.9 1.9 0 0 1 25.9 3 L25.9 32 A1.9 1.9 0 0 1 22.1 32 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M22.1 3 A1.9 1.9 0 0 1 25.9 3 L25.9 32 A1.9 1.9 0 0 1 22.1 32 Z" fill="#C98A3A"/>
    </g>
    <g data-part="hull">
    <path class="sh" d="M3 24 L9 30 H37 L45 24 C45 36 40 44.4 33 44.4 H14 C7 44.4 3 35 3 24 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M3 24 L9 30 H37 L45 24 C45 36 40 44.4 33 44.4 H14 C7 44.4 3 35 3 24 Z" fill="#A9683A"/>
    <circle cx="16" cy="37" r="2" fill="#FFBE2E"/>
    <circle cx="24" cy="37" r="2" fill="#FFBE2E"/>
    <circle cx="32" cy="37" r="2" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sail">
    <path class="gap" d="M9 7 C18 4 30 4 39 7 C36 14 36 20 39 26 C30 23 18 23 9 26 C12 20 12 14 9 7 Z"/>
    <path d="M9 7 C18 4 30 4 39 7 C36 14 36 20 39 26 C30 23 18 23 9 26 C12 20 12 14 9 7 Z"/>
    <path class="ko" d="M20.6 19.52 Q20.6 21.02 22.1 21.02 L25.9 21.02 Q27.4 21.02 27.4 19.52 L27.4 19.28 Q27.4 17.78 25.9 17.78 L22.1 17.78 Q20.6 17.78 20.6 19.28 Z"/>
    <circle class="ko" cx="20" cy="13" r="2.5"/>
    <circle class="ko" cx="28" cy="13" r="2.5"/>
    </g>
    <g data-part="mast">
    <path class="gap" d="M22.1 3 A1.9 1.9 0 0 1 25.9 3 L25.9 32 A1.9 1.9 0 0 1 22.1 32 Z"/>
    <path d="M22.1 3 A1.9 1.9 0 0 1 25.9 3 L25.9 32 A1.9 1.9 0 0 1 22.1 32 Z"/>
    </g>
    <g data-part="hull">
    <path class="gap" d="M3 24 L9 30 H37 L45 24 C45 36 40 44.4 33 44.4 H14 C7 44.4 3 35 3 24 Z"/>
    <path d="M3 24 L9 30 H37 L45 24 C45 36 40 44.4 33 44.4 H14 C7 44.4 3 35 3 24 Z"/>
    <circle class="ko" cx="16" cy="37" r="2"/>
    <circle class="ko" cx="24" cy="37" r="2"/>
    <circle class="ko" cx="32" cy="37" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sail">
    <path class="s ac" d="M9 7 C18 4 30 4 39 7 C36 14 36 20 39 26 C30 23 18 23 9 26 C12 20 12 14 9 7 Z"/>
    <path d="M20.6 19.4 L27.4 19.4"/>
    <circle class="dot" cx="20" cy="13" r="2.13"/>
    <circle class="dot" cx="28" cy="13" r="2.13"/>
    </g>
    <g data-part="mast">
    <path class="s ac" d="M22.1 3 A1.9 1.9 0 0 1 25.9 3 L25.9 32 A1.9 1.9 0 0 1 22.1 32 Z"/>
    </g>
    <g data-part="hull">
    <path class="s" d="M3 24 L9 30 H37 L45 24 C45 36 40 44.4 33 44.4 H14 C7 44.4 3 35 3 24 Z"/>
    <circle class="dot" cx="16" cy="37" r="1.7"/>
    <circle class="dot" cx="24" cy="37" r="1.7"/>
    <circle class="dot" cx="32" cy="37" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: [32.6, 7], 4: "M24 2.6 L24 32.4", 5: [48.2, 7.4] },
  parts: { all: null, sail: "all", mast: "all", hull: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 6, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
