// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "komodo", label: "Komodo", group: "More animals", story: "Tongue out first", color: "#7E8F5A", accent: "#FF5263",
  body: "creature", size: 1.4,
  glass: { front: ["body"], back: ["tongue"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tongue">
    <path class="sh" d="M38 23.3 Q38 24.5 39.2 24.5 L44.8 24.5 Q46 24.5 46 23.3 L46 22.7 Q46 21.5 44.8 21.5 L39.2 21.5 Q38 21.5 38 22.7 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M38 23.3 Q38 24.5 39.2 24.5 L44.8 24.5 Q46 24.5 46 23.3 L46 22.7 Q46 21.5 44.8 21.5 L39.2 21.5 Q38 21.5 38 22.7 Z" fill="#FF5263"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M40 18 C42 24 38 28 32 28 L33 38 H27 L25 30 H17 L16 38 H10 L10 28 C6 28 4 33 3 38 C1 30 3 22 10 20 C18 17 24 18 29 15 C34 12 39 13 40 18 Z" fill="#616f4f" transform="translate(0 1.6)"/>
    <path d="M40 18 C42 24 38 28 32 28 L33 38 H27 L25 30 H17 L16 38 H10 L10 28 C6 28 4 33 3 38 C1 30 3 22 10 20 C18 17 24 18 29 15 C34 12 39 13 40 18 Z" fill="#7E8F5A"/>
    <path d="M15 23 L16 23 M21 22.4 L22 22.4 M27 21 L28 21" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="34.4" cy="18.4" r="1.7" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tongue">
    <path class="gap" d="M38 23.3 Q38 24.5 39.2 24.5 L44.8 24.5 Q46 24.5 46 23.3 L46 22.7 Q46 21.5 44.8 21.5 L39.2 21.5 Q38 21.5 38 22.7 Z"/>
    <path d="M38 23.3 Q38 24.5 39.2 24.5 L44.8 24.5 Q46 24.5 46 23.3 L46 22.7 Q46 21.5 44.8 21.5 L39.2 21.5 Q38 21.5 38 22.7 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M40 18 C42 24 38 28 32 28 L33 38 H27 L25 30 H17 L16 38 H10 L10 28 C6 28 4 33 3 38 C1 30 3 22 10 20 C18 17 24 18 29 15 C34 12 39 13 40 18 Z"/>
    <path d="M40 18 C42 24 38 28 32 28 L33 38 H27 L25 30 H17 L16 38 H10 L10 28 C6 28 4 33 3 38 C1 30 3 22 10 20 C18 17 24 18 29 15 C34 12 39 13 40 18 Z"/>
    <path class="ko" d="M15 23.9 Q15 24.4 15.5 24.4 L15.5 24.4 Q16 24.4 16 23.9 L16 22.1 Q16 21.6 15.5 21.6 L15.5 21.6 Q15 21.6 15 22.1 Z"/>
    <path class="ko" d="M21 23.3 Q21 23.8 21.5 23.8 L21.5 23.8 Q22 23.8 22 23.3 L22 21.5 Q22 21 21.5 21 L21.5 21 Q21 21 21 21.5 Z"/>
    <path class="ko" d="M27 21.9 Q27 22.4 27.5 22.4 L27.5 22.4 Q28 22.4 28 21.9 L28 20.1 Q28 19.6 27.5 19.6 L27.5 19.6 Q27 19.6 27 20.1 Z"/>
    <circle class="ko" cx="34.4" cy="18.4" r="1.7"/>
    </g>`,
  line: `
    <g data-part="tongue">
    <path class="s ac" d="M38 23.3 Q38 24.5 39.2 24.5 L44.8 24.5 Q46 24.5 46 23.3 L46 22.7 Q46 21.5 44.8 21.5 L39.2 21.5 Q38 21.5 38 22.7 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M40 18 C42 24 38 28 32 28 L33 38 H27 L25 30 H17 L16 38 H10 L10 28 C6 28 4 33 3 38 C1 30 3 22 10 20 C18 17 24 18 29 15 C34 12 39 13 40 18 Z"/>
    <path d="M15 23 L16 23 M21 22.4 L22 22.4 M27 21 L28 21"/>
    <circle class="dot" cx="34.4" cy="18.4" r="1.44"/>
    </g>`,
  pen: { 0: "M38 23 L46 23", 1: [117.8, 7.4] },
  parts: { tongue: null, body: null },
  motion: [
    { verb: "slide", part: "tongue", by: [3, 0], hold: 50, sfx: "rasp", beats: 2 },
  ],
};
